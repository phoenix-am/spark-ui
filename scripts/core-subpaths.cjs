/**
 * Subpath entries of @sparkwire/core (e.g. `@sparkwire/core/kbd`), read from
 * packages/core/tsup.config.ts so the build stays the single list.
 * Jest and the docs site use this to point each subpath at the component source,
 * so a new component works in tests and demos without extra config.
 */
const fs = require('node:fs');
const path = require('node:path');

const repo = path.resolve(__dirname, '..');

function coreSubpaths() {
  const tsup = fs.readFileSync(path.join(repo, 'packages/core/tsup.config.ts'), 'utf8');
  const out = [];
  const re = /'([a-z0-9-]+)\/index':\s*'src\/([A-Za-z0-9/]+)\/index\.tsx?'/g;
  let m;
  while ((m = re.exec(tsup))) out.push({ slug: m[1], dir: path.join(repo, 'packages/core/src', m[2]) });
  return out;
}

module.exports = { coreSubpaths };
