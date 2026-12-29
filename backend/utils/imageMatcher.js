/**
 * Normalize a product name, model/SKU, or image filename for matching.
 * Ignores uppercase/lowercase, spaces, hyphens, underscores, and image extensions (.jpg, .jpeg, .png, .webp).
 */
export function normalizeMatchKey(value, isFilename = false) {
  let str = String(value || '').trim();
  if (isFilename) {
    str = str.replace(/\.(jpg|jpeg|png|webp)$/i, '');
  }
  return str.toLowerCase().replace(/[\s\-_]+/g, '');
}

const DEMO_IMAGE_PATTERNS = [
  'prod_downlight_1791451418016',
  'prod_cable_1791451428788',
  'prod_floodlight_1791451459906',
  'prod_mcb_1791451449276',
  'prod_socket_1791451439423',
  'prod_smart_switch'
];

export function isDemoPlaceholderImage(url) {
  const s = String(url || '').trim().toLowerCase();
  if (!s) return false;
  return DEMO_IMAGE_PATTERNS.some((pat) => s.includes(pat));
}

/**
 * Determine whether a product already has a real (non-demo) image assigned.
 */
export function hasExistingProductImage(product) {
  if (!product) return false;
  if (typeof product.image === 'string' && product.image.trim().length > 0 && !isDemoPlaceholderImage(product.image)) {
    return true;
  }
  if (typeof product.images === 'string' && product.images.trim().length > 0) {
    try {
      const parsed = JSON.parse(product.images);
      if (Array.isArray(parsed) && parsed.some((u) => typeof u === 'string' && u.trim().length > 0 && !isDemoPlaceholderImage(u))) {
        return true;
      }
    } catch {
      // Ignore malformed JSON
    }
  }
  return false;
}

/**
 * Match extracted image entries against existing database products.
 * Classifies each image as 'matched', 'uncertain', or 'unmatched'.
 */
export function matchImagesToProducts(imageEntries, products) {
  const byNormalizedName = new Map();
  const byNormalizedModel = new Map();
  const normalizedProducts = [];

  for (const prod of products || []) {
    const nameKey = normalizeMatchKey(prod.name, false);
    const modelKey = normalizeMatchKey(prod.model, false);
    const hasExisting = hasExistingProductImage(prod);

    const summary = {
      id: prod.id,
      name: prod.name,
      model: prod.model || '',
      hasExistingImage: hasExisting,
      existingImageUrl: prod.image || '',
      nameKey,
      modelKey
    };
    normalizedProducts.push(summary);

    if (nameKey) {
      if (!byNormalizedName.has(nameKey)) byNormalizedName.set(nameKey, []);
      byNormalizedName.get(nameKey).push(summary);
    }
    if (modelKey) {
      if (!byNormalizedModel.has(modelKey)) byNormalizedModel.set(modelKey, []);
      byNormalizedModel.get(modelKey).push(summary);
    }
  }

  return (imageEntries || []).map((entry) => {
    const key = normalizeMatchKey(entry.filename, true);
    if (!key) {
      return {
        fileId: entry.fileId,
        filename: entry.filename,
        size: entry.size,
        mimeType: entry.mimeType,
        normalizedKey: key,
        status: 'unmatched',
        matchedProductId: null,
        matchedProductName: '',
        matchedProductModel: '',
        hasExistingImage: false,
        existingImageUrl: '',
        autoSelected: false,
        matchReason: 'Filename is empty after normalization',
        candidates: []
      };
    }

    const exactMap = new Map();
    for (const p of byNormalizedName.get(key) || []) {
      exactMap.set(p.id, { ...p, matchedBy: 'name' });
    }
    for (const p of byNormalizedModel.get(key) || []) {
      if (!exactMap.has(p.id)) {
        exactMap.set(p.id, { ...p, matchedBy: 'model' });
      }
    }

    const exactMatches = Array.from(exactMap.values());

    if (exactMatches.length === 1) {
      const match = exactMatches[0];
      return {
        fileId: entry.fileId,
        filename: entry.filename,
        size: entry.size,
        mimeType: entry.mimeType,
        normalizedKey: key,
        status: 'matched',
        matchedProductId: match.id,
        matchedProductName: match.name,
        matchedProductModel: match.model,
        hasExistingImage: match.hasExistingImage,
        existingImageUrl: match.existingImageUrl,
        autoSelected: !match.hasExistingImage,
        matchReason: match.matchedBy === 'model' ? 'Exact normalized SKU/model match' : 'Exact normalized name match',
        candidates: [match]
      };
    }

    if (exactMatches.length > 1) {
      return {
        fileId: entry.fileId,
        filename: entry.filename,
        size: entry.size,
        mimeType: entry.mimeType,
        normalizedKey: key,
        status: 'uncertain',
        matchedProductId: null,
        matchedProductName: '',
        matchedProductModel: '',
        hasExistingImage: false,
        existingImageUrl: '',
        autoSelected: false,
        matchReason: `Multiple products (${exactMatches.length}) share the same normalized name/model`,
        candidates: exactMatches.slice(0, 10)
      };
    }

    // No exact match — check for close partial normalized matches (min 4 chars)
    const partialCandidates = [];
    if (key.length >= 4) {
      for (const p of normalizedProducts) {
        if (
          (p.nameKey.length >= 4 && (p.nameKey.includes(key) || key.includes(p.nameKey))) ||
          (p.modelKey.length >= 4 && (p.modelKey.includes(key) || key.includes(p.modelKey)))
        ) {
          partialCandidates.push(p);
          if (partialCandidates.length >= 5) break;
        }
      }
    }

    if (partialCandidates.length > 0) {
      return {
        fileId: entry.fileId,
        filename: entry.filename,
        size: entry.size,
        mimeType: entry.mimeType,
        normalizedKey: key,
        status: 'uncertain',
        matchedProductId: null,
        matchedProductName: '',
        matchedProductModel: '',
        hasExistingImage: false,
        existingImageUrl: '',
        autoSelected: false,
        matchReason: 'Partial normalized match found — please verify product',
        candidates: partialCandidates
      };
    }

    return {
      fileId: entry.fileId,
      filename: entry.filename,
      size: entry.size,
      mimeType: entry.mimeType,
      normalizedKey: key,
      status: 'unmatched',
      matchedProductId: null,
      matchedProductName: '',
      matchedProductModel: '',
      hasExistingImage: false,
      existingImageUrl: '',
      autoSelected: false,
      matchReason: 'No matching product found',
      candidates: []
    };
  });
}
