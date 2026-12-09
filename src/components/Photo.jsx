import meta from '../config/photoMeta.json';

import { photoUrl } from '../config/photoUrl';

/**
 * A responsive, lazy-loaded photo. `name` is the path under src/assets
 * without the extension, e.g. "photos/suite". `sizes` tells the browser how
 * wide the image is drawn so it can pick the smaller file on phones.
 * `cropFrom` keeps one edge in view where a layout crops the photo ("top" for a
 * statue whose head would otherwise be cut off).
 */
export default function Photo({ name, alt, sizes = '(max-width: 720px) 100vw, 50vw', eager = false, className, cropFrom }) {
  const { w, h } = meta[name];
  const smallWidth = Math.round((800 * w) / Math.max(w, h));

  return (
    <img
      className={className}
      style={cropFrom ? { objectPosition: cropFrom } : undefined}
      src={photoUrl(name)}
      srcSet={`${photoUrl(name, true)} ${smallWidth}w, ${photoUrl(name)} ${w}w`}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  );
}
