import React from 'react';
import { render, screen } from '@testing-library/react';
import { Separator } from '..';

describe('Separator', () => {
  test('is announced as a horizontal separator by default', () => {
    render(<Separator />);
    const sep = screen.getByRole('separator');
    expect(sep).toHaveAttribute('aria-orientation', 'horizontal');
    expect(sep).toHaveAttribute('data-orientation', 'horizontal');
    expect(sep).not.toHaveAttribute('data-has-label');
  });

  test('supports a vertical orientation', () => {
    render(<Separator orientation="vertical" />);
    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
  });

  test('renders a label in the middle of a horizontal line', () => {
    render(<Separator label="or" />);
    const sep = screen.getByRole('separator');
    expect(sep).toHaveAttribute('data-has-label');
    expect(screen.getByText('or')).toBeInTheDocument();
  });

  test('ignores the label on a vertical separator', () => {
    render(<Separator orientation="vertical" label="or" />);
    expect(screen.queryByText('or')).toBeNull();
    expect(screen.getByRole('separator')).not.toHaveAttribute('data-has-label');
  });

  test('decorative separators are hidden from assistive technology', () => {
    const { container } = render(<Separator decorative />);
    expect(screen.queryByRole('separator')).toBeNull();
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });
});
