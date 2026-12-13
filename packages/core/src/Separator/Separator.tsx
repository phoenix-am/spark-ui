import React from 'react';
import { useDefaults, slot, ClassNames } from '../internal/defaults';

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Default `horizontal`. A vertical separator ignores `label`. */
  orientation?: 'horizontal' | 'vertical';
  /** Optional text shown in the middle of a horizontal line, e.g. "or". */
  label?: React.ReactNode;
  /** Hide the separator from assistive technology when it only adds visual spacing. */
  decorative?: boolean;
  /** Extra class names for the component's inner parts, keyed by part name. */
  classNames?: ClassNames<'root' | 'label'>;
}

/**
 * A divider line between sections, horizontal or vertical, with an optional label.
 *
 * It is announced as a separator unless `decorative` is set, in which case it
 * is hidden from screen readers.
 *
 * Style hooks: `.sp-separator[data-orientation][data-has-label]`.
 */
export function Separator(inProps: SeparatorProps) {
  const {
    orientation = 'horizontal',
    label,
    decorative = false,
    className,
    classNames,
    ...rest
  } = useDefaults('Separator', inProps);
  const hasLabel = label !== undefined && label !== null && label !== '' && orientation === 'horizontal';

  if (decorative) {
    return (
      <div
        aria-hidden="true"
        className={slot('sp-separator', classNames, 'root', className)}
        data-orientation={orientation}
        {...rest}
      />
    );
  }

  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={slot('sp-separator', classNames, 'root', className)}
      data-orientation={orientation}
      data-has-label={hasLabel ? '' : undefined}
      {...rest}
    >
      {hasLabel ? (
        <span className={slot('sp-separator__label', classNames, 'label')}>{label}</span>
      ) : null}
    </div>
  );
}
