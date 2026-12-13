/** Windows High Contrast (forced-colors) support for Button and the shared focus ring. jsdom cannot evaluate the media query, so these read the stylesheets and check the selectors match what Button actually renders. */
import React from 'react';
import { readFileSync } from 'fs';
import { join } from 'path';
import { render, screen } from '@testing-library/react';
import { Button } from '..';

const css = (name: string) =>
  readFileSync(join(__dirname, '..', 'styles', name), 'utf8');
/** Everything from the forced-colors block to the end of the file. */
const forcedBlock = (name: string) => {
  const text = css(name);
  const at = text.indexOf('@media (forced-colors: active)');
  expect(at).toBeGreaterThanOrEqual(0);
  return text.slice(at);
};

describe('Button under forced-colors', () => {
  test('text and outlined buttons get a visible ButtonText border', () => {
    const block = forcedBlock('button.css');
    expect(block).toMatch(
      /\[data-variant='outlined'\][^{]*\{[^}]*border:\s*2px solid ButtonText/
    );
    expect(block).toMatch(
      /\[data-variant='text'\][^{]*\{[^}]*border:\s*2px solid ButtonText/
    );
    expect(block).toMatch(
      /\[data-variant='contained'\][^{]*\{[^}]*border-color:\s*ButtonText/
    );
  });

  test('disabled buttons use GrayText for text and border', () => {
    const block = forcedBlock('button.css');
    expect(block).toMatch(
      /\.sp-button:disabled,\s*\.sp-button\[data-disabled\]\s*\{[^}]*color:\s*GrayText/
    );
    expect(block).toMatch(
      /\.sp-button:disabled,\s*\.sp-button\[data-disabled\]\s*\{[^}]*border-color:\s*GrayText/
    );
  });

  test('the button focus ring uses Highlight and is never removed', () => {
    const block = forcedBlock('button.css');
    expect(block).toMatch(
      /\.sp-button:focus-visible\s*\{[^}]*outline:\s*2px solid Highlight/
    );
    expect(block).not.toMatch(/outline:\s*(none|0)\b/);
    expect(block).not.toMatch(/forced-color-adjust:\s*none/);
  });

  test.each(['contained', 'outlined', 'text'] as const)(
    'a %s Button renders the state the forced-colors selectors target',
    (variant) => {
      render(
        <>
          <Button variant={variant}>{variant} enabled</Button>
          <Button variant={variant} disabled>
            {variant} disabled
          </Button>
        </>
      );
      const enabled = screen.getByRole('button', {
        name: `${variant} enabled`,
      });
      const disabled = screen.getByRole('button', {
        name: `${variant} disabled`,
      });
      expect(enabled).toHaveAttribute('data-variant', variant);
      expect(enabled.classList.contains('sp-button')).toBe(true);
      expect(disabled).toHaveAttribute('data-variant', variant);
      expect(disabled.hasAttribute('data-disabled')).toBe(true);
      expect((disabled as HTMLButtonElement).disabled).toBe(true);
    }
  );
});

describe('shared focus ring under forced-colors', () => {
  test('base.css ties :focus-visible to Highlight and never removes it', () => {
    const block = forcedBlock('base.css');
    expect(block).toMatch(
      /:focus-visible\s*\{[^}]*outline:\s*2px solid Highlight/
    );
    expect(block).not.toMatch(/outline:\s*(none|0)\b/);
    expect(block).not.toMatch(/forced-color-adjust:\s*none/);
  });
});
