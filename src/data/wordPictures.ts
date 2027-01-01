const files = import.meta.glob<string>('../assets/words/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** An SVG picture of each word in words.json, by word. */
export const wordPictures: Partial<Record<string, string>> = Object.fromEntries(
  Object.entries(files).map(([path, svg]) => [
    path.slice(path.lastIndexOf('/') + 1, -'.svg'.length),
    svg,
  ]),
);
