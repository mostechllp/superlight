// Shared in-flight & short-lived cache for read-only catalog endpoints
// Eliminates duplicate /api/* requests when multiple home page sections mount together.

const jsonCache = new Map();
const CACHE_TTL_MS = 60 * 1000; // 1 minute

export function cachedFetchJson(url, options) {
  const now = Date.now();
  const cached = jsonCache.get(url);
  if (cached && now - cached.ts < CACHE_TTL_MS) {
    return cached.promise;
  }

  const promise = fetch(url, options)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .catch((err) => {
      // Evict failed requests so future callers can retry
      const entry = jsonCache.get(url);
      if (entry && entry.promise === promise) {
        jsonCache.delete(url);
      }
      throw err;
    });

  jsonCache.set(url, { ts: now, promise });
  return promise;
}

/**
 * Injects Cloudinary auto-format, auto-quality, and responsive width transforms
 * so large PNGs stored on res.cloudinary.com are served as sized WebP/AVIF.
 */
export function optimizeImageUrl(url, width = 400) {
  if (!url || typeof url !== 'string') return url;
  if (url.includes('res.cloudinary.com') && url.includes('/image/upload/')) {
    const afterUpload = url.split('/image/upload/')[1] || '';
    // Skip if already transformed
    if (afterUpload.startsWith('f_auto') || afterUpload.startsWith('w_') || afterUpload.startsWith('q_')) {
      return url;
    }
    return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${width},c_limit/`);
  }
  return url;
}
