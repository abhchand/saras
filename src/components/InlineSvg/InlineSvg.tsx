import styles from './InlineSvg.module.css';

interface InlineSvgProps {
  /** SVG markup from this repository, imported with `?raw`. */
  svg: string;
  /** Describes the picture. Leave out if it is only decoration. */
  label?: string;
  className?: string;
}

/** Draws an SVG in the page, so CSS can color it and it can use our fonts. */
export function InlineSvg({ svg, label, className }: InlineSvgProps) {
  return (
    <span
      className={[styles.svg, className].filter(Boolean).join(' ')}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
