## What this changes

<!-- One or two sentences. Link the issue: Fixes #123 -->

## Screenshots

<!-- For anything visual: before and after, in light and dark mode. Delete if not visual. -->

## How I verified it

<!-- The commands you ran and what you checked by hand, e.g. "npm test passes; checked the demo with a keyboard and VoiceOver". -->

## Checklist

- [ ] One change per pull request
- [ ] Added a changeset (`npx changeset`) if anything in `packages/` changed
- [ ] `npm run typecheck`, `npm test` and `npm run build` pass locally
- [ ] Committed the regenerated `registry/` if `npm run build` changed it
- [ ] Merge conflicts in generated files (`registry/`, `docs/translations.md`) fixed by re-running the scripts, not by hand
- [ ] Works with the keyboard and has accessible names (for UI changes)
- [ ] New built-in text added to `internal/messages.tsx` in every language (or noted below)
- [ ] No breaking API changes, or a deprecation with a development warning
