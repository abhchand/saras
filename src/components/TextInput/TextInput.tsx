import type { ComponentProps } from 'react';
import styles from './TextInput.module.css';

type TextInputProps = { label: string } & ComponentProps<'input'>;

/** A one-line text box. The label is read out but not shown. */
export function TextInput({ label, className, ...props }: TextInputProps) {
  const classes = [styles.input, className].filter(Boolean).join(' ');
  return <input type="text" aria-label={label} {...props} className={classes} />;
}
