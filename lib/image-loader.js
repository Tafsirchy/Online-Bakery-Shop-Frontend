export default function imageLoader({ src, width, quality }) {
  if (!src || typeof src !== 'string') return '';

  try {
    if (src.includes('images.unsplash.com')) {
      const url = new URL(src);
      url.searchParams.set('w', String(width || 800));
      url.searchParams.set('q', String(quality || 75));
      url.searchParams.set('auto', 'format');
      url.searchParams.set('fit', 'crop');
      return url.toString();
    }
  } catch {
    return src;
  }

  return src;
}
