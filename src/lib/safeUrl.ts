/**
 * Security helpers for validating static image paths and outbound URLs.
 * Allows only local /images/ paths, covers from /api/posts, or explicit HTTPS URLs.
 */

export function sanitizeImageSrc(src: string): string | null {
  const trimmed = src.trim();
  if (
    (trimmed.startsWith('/images/') && !trimmed.includes('..')) ||
    /^\/api\/posts\?cover=[a-f0-9]{32}\.jpg$/.test(trimmed)
  ) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

export function sanitizeExternalUrl(url: string): string | null {
  const trimmed = url.trim();
  if (trimmed.startsWith('#')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'mailto:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}
