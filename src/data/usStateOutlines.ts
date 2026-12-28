const files = import.meta.glob<string>('../assets/us-states/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** The SVG markup of a state's outline, with a dot at its capital. */
export function getUsStateOutline(abbreviation: string): string {
  const file = `../assets/us-states/${abbreviation.toLowerCase()}.svg`;
  const svg = files[file];
  if (svg === undefined) throw new Error(`No outline for ${abbreviation}`);
  return svg;
}
