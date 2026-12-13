/**
 * `npm run generate:component` creates a new component and registers it
 * everywhere it needs to be, so `npm run build`, the tests and the docs site
 * work straight away. See CONTRIBUTING.md#adding-a-component.
 */
const fs = require('node:fs');
const path = require('node:path');

const repo = path.resolve(__dirname, '..');
const file = (p) => path.join(repo, p);

/** Category ids used in scripts/entries.mjs, so the prompt offers real ones. */
function categories() {
  const src = fs.readFileSync(file('scripts/entries.mjs'), 'utf8');
  const ids = new Set();
  for (const m of src.matchAll(/\],\s*'([a-z-]+)'/g)) ids.add(m[1]);
  return [...ids].sort();
}

/** Insert `text` right after the first line matching `anchor`, once. */
function insertAfter(relPath, anchor, text, alreadyThere) {
  const p = file(relPath);
  const src = fs.readFileSync(p, 'utf8');
  if (src.includes(alreadyThere)) return `${relPath}: already registered`;
  const at = src.indexOf(anchor);
  if (at === -1) throw new Error(`${relPath}: could not find "${anchor.trim()}"`);
  const end = at + anchor.length;
  fs.writeFileSync(p, src.slice(0, end) + text + src.slice(end));
  return `${relPath}: registered`;
}

module.exports = function (plop) {
  const pascal = (s) => plop.getHelper('pascalCase')(s);
  const kebab = (s) => plop.getHelper('kebabCase')(s);

  plop.setGenerator('component', {
    description: 'Create a component and register it for the build, tests and docs',
    prompts: [
      {
        type: 'input',
        name: 'componentName',
        message: 'Component name (e.g. PinInput):',
        validate(value) {
          if (!/^[A-Za-z][A-Za-z0-9 -]*$/.test(value)) return 'Use letters and digits, e.g. PinInput';
          if (fs.existsSync(file(`packages/core/src/${pascal(value)}`))) return `packages/core/src/${pascal(value)} already exists`;
          return true;
        },
      },
      {
        type: 'list',
        name: 'category',
        message: 'Docs category (the group it is listed under):',
        choices: categories(),
      },
      {
        type: 'input',
        name: 'summary',
        message: 'One sentence on what it does (used in the docs and the changeset):',
        validate: (v) => (v.trim().length > 10 ? true : 'Write one short sentence'),
      },
    ],
    actions: [
      // Source
      { type: 'add', path: '../packages/core/src/{{pascalCase componentName}}/{{pascalCase componentName}}.tsx', templateFile: './plop-templates/component.hbs' },
      { type: 'add', path: '../packages/core/src/{{pascalCase componentName}}/index.ts', templateFile: './plop-templates/component.index.hbs' },
      { type: 'append', path: '../packages/core/src/index.ts', templateFile: './plop-templates/component.export.hbs', separator: '\n' },
      // Styles
      { type: 'add', path: '../packages/core/src/styles/{{kebabCase componentName}}.css', templateFile: './plop-templates/component.css.hbs' },
      { type: 'append', path: '../packages/core/src/styles/index.css', template: "@import './{{kebabCase componentName}}.css';", separator: '\n' },
      // Tests, docs and demos
      { type: 'add', path: '../packages/core/src/__tests__/{{kebabCase componentName}}.test.tsx', templateFile: './plop-templates/component.test.hbs' },
      { type: 'add', path: '../site/src/content/{{kebabCase componentName}}.md', templateFile: './plop-templates/component.content.hbs' },
      { type: 'add', path: '../site/src/demos/{{kebabCase componentName}}/01-basic.tsx', templateFile: './plop-templates/component.demo.hbs' },
      { type: 'add', path: '../site/src/demos/{{kebabCase componentName}}/playground.tsx', templateFile: './plop-templates/component.playground.hbs' },
      // Release note
      { type: 'add', path: '../.changeset/add-{{kebabCase componentName}}.md', templateFile: './plop-templates/component.changeset.hbs' },
      // Build entry, package exports and docs registry
      function register(answers) {
        const name = pascal(answers.componentName);
        const slug = kebab(answers.componentName);
        const done = [];
        done.push(insertAfter('packages/core/tsup.config.ts', '  entry: {\n', `    '${slug}/index': 'src/${name}/index.ts',\n`, `'${slug}/index'`));
        done.push(
          insertAfter(
            'packages/core/package.json',
            '  "exports": {\n',
            `    "./${slug}": {\n      "types": "./dist/${slug}/index.d.ts",\n      "import": "./dist/${slug}/index.mjs",\n      "require": "./dist/${slug}/index.js"\n    },\n`,
            `"./${slug}": {`,
          ),
        );
        done.push(insertAfter('packages/core/package.json', '  "typesVersions": {\n    "*": {\n', `      "${slug}": [\n        "./dist/${slug}/index.d.ts"\n      ],\n`, `"${slug}": [`));
        done.push(insertAfter('scripts/entries.mjs', 'export const ENTRIES = [\n', `  ['${slug}', ['${name}/${name}.tsx'], '${answers.category}'],\n`, `['${slug}',`));
        JSON.parse(fs.readFileSync(file('packages/core/package.json'), 'utf8'));
        return done.join('\n');
      },
      function printNextSteps(answers) {
        const name = pascal(answers.componentName);
        const slug = kebab(answers.componentName);
        return [
          '',
          `${name} is created and registered. Next:`,
          `  1. Build it out in packages/core/src/${name}/${name}.tsx and styles/${slug}.css`,
          `  2. Add a second demo in site/src/demos/${slug}/ and fill in site/src/content/${slug}.md`,
          `  3. Write real tests in packages/core/src/__tests__/${slug}.test.tsx`,
          '  4. npm run build && npx tsc --noEmit -p tsconfig.json && npx jest',
          '  5. Commit everything, including the regenerated registry/ and the changeset',
        ].join('\n');
      },
    ],
  });
};
