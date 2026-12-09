// Every image exists twice: `name.webp` (long edge up to 1600px) and
// `name-sm.webp` (800px). Vite fingerprints both and hands back their URLs.
const URLS = import.meta.glob('../assets/{photos,places}/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function photoUrl(name, small = false) {
  return URLS[`../assets/${name}${small ? '-sm' : ''}.webp`];
}
