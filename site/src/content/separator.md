## Features

- A divider line between sections, horizontal by default or `orientation="vertical"`.
- An optional `label` (such as "or") sits in the middle of a horizontal line.
- `decorative` hides it from screen readers when it only adds spacing.

## Accessibility

- Rendered with `role="separator"` and `aria-orientation`, so assistive technology knows the content is split.
- With `decorative`, it is `aria-hidden` and skipped entirely.
- The label is plain text, so it is read out where it appears.

## Best practices

- Use `decorative` when a heading already marks the new section.
- Keep labels to a word or two; a sentence belongs in a heading.
