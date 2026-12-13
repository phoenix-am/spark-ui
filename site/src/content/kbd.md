## Features

- Shows a keyboard key or shortcut in a `<kbd>` element, styled like a key cap.
- `keys` renders a shortcut from key names; `mod` becomes ⌘ on Apple platforms and Ctrl elsewhere.
- Two sizes (`small`, `medium`).

## Accessibility

- Uses the native `<kbd>` element, so screen readers announce the key text as written.
- Write out the action next to the shortcut ("Search ⌘ K"); a key on its own does not say what it does.

## Best practices

- Use it for shortcuts that actually work in your app.
- Prefer `keys={['mod', 'k']}` over hard-coding ⌘, so Windows and Linux users see Ctrl.
