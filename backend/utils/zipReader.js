import zlib from 'node:zlib';
import path from 'node:path';

const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const MAX_ENTRIES = 2000;
const MAX_SINGLE_FILE_BYTES = 15 * 1024 * 1024; // 15 MB
const MAX_TOTAL_UNCOMPRESSED_BYTES = 250 * 1024 * 1024; // 250 MB

/**
 * Detect image MIME type from magic bytes and verify it matches the file extension.
 */
export function detectImageMimeType(buffer, ext) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null;

  const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  const isPng =
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a;
  const isWebp =
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP';

  const normalizedExt = String(ext || '').toLowerCase();
  if ((normalizedExt === '.jpg' || normalizedExt === '.jpeg') && isJpeg) return 'image/jpeg';
  if (normalizedExt === '.png' && isPng) return 'image/png';
  if (normalizedExt === '.webp' && isWebp) return 'image/webp';

  return null;
}

/**
 * Locate the End of Central Directory (EOCD) record in a ZIP buffer.
 */
function findEocdOffset(buffer) {
  const minOffset = Math.max(0, buffer.length - 65557);
  for (let i = buffer.length - 22; i >= minOffset; i--) {
    if (buffer.readUInt32LE(i) === 0x06054b50) {
      return i;
    }
  }
  return -1;
}

/**
 * Safely extract valid image files from a ZIP buffer without external dependencies.
 * Guards against non-ZIP files, path traversal, zip bombs, and spoofed image extensions.
 */
export function extractImagesFromZip(zipBuffer) {
  if (!Buffer.isBuffer(zipBuffer) || zipBuffer.length < 22) {
    throw new Error('Invalid or empty ZIP file.');
  }

  const eocdOffset = findEocdOffset(zipBuffer);
  if (eocdOffset === -1) {
    throw new Error('Invalid ZIP archive: End of Central Directory not found.');
  }

  const totalEntries = zipBuffer.readUInt16LE(eocdOffset + 10);
  const centralDirSize = zipBuffer.readUInt32LE(eocdOffset + 12);
  const centralDirOffset = zipBuffer.readUInt32LE(eocdOffset + 16);

  if (totalEntries > MAX_ENTRIES) {
    throw new Error(`ZIP archive contains too many entries (${totalEntries}). Maximum allowed is ${MAX_ENTRIES}.`);
  }

  if (centralDirOffset + centralDirSize > eocdOffset) {
    throw new Error('Corrupt ZIP archive: Central Directory out of bounds.');
  }

  const entries = [];
  const rejected = [];
  let totalUncompressedBytes = 0;
  let offset = centralDirOffset;

  for (let i = 0; i < totalEntries; i++) {
    if (offset + 46 > eocdOffset || zipBuffer.readUInt32LE(offset) !== 0x02014b50) {
      throw new Error('Corrupt ZIP archive: Invalid Central Directory header.');
    }

    const flags = zipBuffer.readUInt16LE(offset + 8);
    const compressionMethod = zipBuffer.readUInt16LE(offset + 10);
    const compressedSize = zipBuffer.readUInt32LE(offset + 20);
    const uncompressedSize = zipBuffer.readUInt32LE(offset + 24);
    const fileNameLen = zipBuffer.readUInt16LE(offset + 28);
    const extraLen = zipBuffer.readUInt16LE(offset + 30);
    const commentLen = zipBuffer.readUInt16LE(offset + 32);
    const localHeaderOffset = zipBuffer.readUInt32LE(offset + 42);

    const rawName = zipBuffer
      .subarray(offset + 46, offset + 46 + fileNameLen)
      .toString((flags & 0x0800) !== 0 ? 'utf8' : 'latin1');

    offset += 46 + fileNameLen + extraLen + commentLen;

    // Skip directories and macOS/Windows metadata files
    if (
      !rawName ||
      rawName.endsWith('/') ||
      rawName.endsWith('\\') ||
      rawName.startsWith('__MACOSX/') ||
      rawName.includes('/__MACOSX/')
    ) {
      continue;
    }

    const normalizedPath = rawName.replace(/\\/g, '/');
    if (normalizedPath.includes('..') || normalizedPath.startsWith('/')) {
      rejected.push({ filename: rawName, reason: 'Unsafe file path rejected.' });
      continue;
    }

    const filename = path.posix.basename(normalizedPath);
    if (!filename || filename === '.DS_Store' || filename === 'Thumbs.db' || filename.startsWith('._')) {
      continue;
    }

    const ext = path.posix.extname(filename).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      rejected.push({ filename, reason: `Unsupported file format (${ext || 'no extension'}). Allowed: .jpg, .jpeg, .png, .webp.` });
      continue;
    }

    if ((flags & 0x0001) !== 0) {
      rejected.push({ filename, reason: 'Encrypted/password-protected ZIP entries are not supported.' });
      continue;
    }

    if (uncompressedSize === 0 || uncompressedSize > MAX_SINGLE_FILE_BYTES) {
      rejected.push({
        filename,
        reason: uncompressedSize === 0 ? 'Empty image file.' : 'Image exceeds 15 MB per-file limit.'
      });
      continue;
    }

    totalUncompressedBytes += uncompressedSize;
    if (totalUncompressedBytes > MAX_TOTAL_UNCOMPRESSED_BYTES) {
      throw new Error('ZIP uncompressed content exceeds the 250 MB safety limit.');
    }

    if (localHeaderOffset + 30 > zipBuffer.length || zipBuffer.readUInt32LE(localHeaderOffset) !== 0x04034b50) {
      rejected.push({ filename, reason: 'Corrupt local file header.' });
      continue;
    }

    const localNameLen = zipBuffer.readUInt16LE(localHeaderOffset + 26);
    const localExtraLen = zipBuffer.readUInt16LE(localHeaderOffset + 28);
    const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
    const dataEnd = dataStart + compressedSize;

    if (dataEnd > zipBuffer.length) {
      rejected.push({ filename, reason: 'Truncated file data in ZIP.' });
      continue;
    }

    const compressedData = zipBuffer.subarray(dataStart, dataEnd);
    let fileBuffer;
    try {
      if (compressionMethod === 0) {
        fileBuffer = Buffer.from(compressedData);
      } else if (compressionMethod === 8) {
        fileBuffer = zlib.inflateRawSync(compressedData, { maxOutputLength: MAX_SINGLE_FILE_BYTES });
      } else {
        rejected.push({ filename, reason: `Unsupported ZIP compression method (${compressionMethod}).` });
        continue;
      }
    } catch {
      rejected.push({ filename, reason: 'Failed to decompress image entry.' });
      continue;
    }

    const mimeType = detectImageMimeType(fileBuffer, ext);
    if (!mimeType) {
      rejected.push({ filename, reason: 'File content does not match a valid JPG, PNG, or WEBP image.' });
      continue;
    }

    entries.push({
      filename,
      entryPath: normalizedPath,
      ext,
      mimeType,
      buffer: fileBuffer,
      size: fileBuffer.length
    });
  }

  return { entries, rejected };
}
