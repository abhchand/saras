import type { ComponentProps } from 'react';
import { Link } from 'react-router';
import styles from './Button.module.css';

type ButtonProps = { variant?: 'yellow' | 'purple' | 'outline' } & (
  | ({ to: string } & Omit<ComponentProps<typeof Link>, 'to'>)
  | ({ to?: undefined } & ComponentProps<'button'>)
);

/** The site's button. Pass `to` to render a link to another page instead. */
export function Button({
  className,
  variant = 'yellow',
  ...props
}: ButtonProps) {
  const classes = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(' ');

  if (props.to !== undefined) {
    return <Link {...props} className={classes} />;
  }

  return <button type="button" {...props} className={classes} />;
}
