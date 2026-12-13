---
title: Separator
slug: separator
order: 47
---

A divider line between sections, horizontal or vertical, optionally with a label such as "or".

## Import

```ts
import { Separator } from '@sparkwire/core/separator';
```

## Props

- `orientation`: `'horizontal'` (default) or `'vertical'`. A vertical separator ignores `label`.
- `label`: text shown in the middle of a horizontal line.
- `decorative`: hides the separator from screen readers when it only adds spacing.
