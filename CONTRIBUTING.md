# Contributing to dsh-plugin-dated-folders

Thanks for contributing! This project is tiny on purpose — keep it that way.

## Development setup

- Node.js >= 18.17
- `npm install` in the package root (installs `zod`)

## Running checks

```bash
# 1. Syntax check
node --check lib/index.js

# 2. Smoke test — validates the plugin API against a stub ctx
node _smoke-test.mjs
```

The smoke test (`_smoke-test.mjs`, gitignored — recreate it locally) looks like:

```js
import plugin from './lib/index.js';

const sections = [];
const ctx = {
  effect(fn) { const r = fn(); return typeof r === 'function' ? r : () => {}; },
  get() { return undefined; },
  systemPrompt: { section(s) { sections.push(s); }, suppressRuntimeContext() {} },
};

// The real Cordis loader parses config through the zod schema first.
plugin.apply(ctx, plugin.Config.parse({}));
plugin.apply(ctx, plugin.Config.parse({ section: 'Custom rule' }));

if (sections.length !== 2) throw new Error('expected 2 sections');
if (sections[0].name !== 'dated-folders:policy') throw new Error('bad section name');
console.log('OK — sections registered:', sections.length);
```

## Code style

Mirror the official plugins (`@deepseek-ai/dsh-persona`, `@deepseek-ai/dsh-plan-mode`):

- Named exports: `name`, `inject`, `Config`, `apply`, plus a default export
- Tabs for indentation, JSDoc on every exported symbol
- Plain JavaScript (ESM), no TypeScript, no bundler
- No `import`/`require` of anything except `zod`; keep dependencies minimal
- Every contribution must be owned by the plugin fiber (`ctx.effect`, `ctx.on`, …)

## Pull request process

1. Fork the repository and create a feature branch.
2. Make your change; run the checks above.
3. Open a PR with a short description of what changed and what you verified.
4. Keep `name`/`inject`/`Config`/`apply` exports stable — breaking changes need a
   major version bump and a CHANGELOG entry.

## Releasing

1. Bump `version` in `package.json` and add a CHANGELOG entry.
2. `npm publish` (unscoped packages publish public by default).
3. Tag the release on GitHub.

## License

By contributing you agree that your contributions are licensed under the MIT License.
