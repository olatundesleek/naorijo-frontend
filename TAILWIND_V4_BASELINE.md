# Tailwind CSS v4 Baseline

## Scope and working tree

This report captures the project baseline before Tailwind CSS v4 integration. No application or configuration files were changed for this inspection. The working tree already contained unrelated changes in `src/components/portal.tsx` and untracked audit/migration documents; these were left untouched.

## Package manager and versions

- Package manager: npm, identified by the root `package-lock.json` (lockfile version 3).
- Runtime: Node.js `v22.14.0`; npm `10.9.2`.
- Declared direct dependencies: Next.js `16.4.6`, React `19.0.0`, and React DOM `19.0.0`.
- Declared development dependencies include ESLint `^9.22.0`, `eslint-config-next` `16.4.6`, TypeScript `^5.8.2`, and Vitest `^5.1.0`.
- Installed top-level versions at inspection: Next.js `16.4.6`, React/React DOM `19.0.0`, ESLint `9.39.5`, `eslint-config-next` `16.4.6`, TypeScript `5.9.3`, and Vitest `5.1.0`.
- `npm ls --depth=0` completed successfully but reported `@emnapi/runtime@1.11.3` and `@img/sharp-wasm32@0.35.5` as extraneous in `node_modules`.

## Build and styling configuration

- Build command: `next build`, using Next.js `16.4.6` with Turbopack.
- `next.config.ts` currently enables `reactStrictMode`; there are no other custom Next.js build or styling options.
- No PostCSS configuration or Tailwind configuration file was found.
- `src/app/globals.css` contains the project's current custom CSS, including root design tokens, base styles, and component/page styles. It does not currently load Tailwind.
- `src/app/layout.tsx` imports `./globals.css` and otherwise provides the root document, metadata, and `AuthProvider`.

## Available scripts and baseline checks

| Check | Script/command | Result |
|---|---|---|
| Production build | `npm run build` | Passed; optimized build completed and routes were generated. |
| Lint | `npm run lint` | Passed; ESLint reported no errors or warnings. |
| TypeScript typecheck | `npm run typecheck` (`tsc --noEmit`) | Passed. |
| Tests | `npm test` (`vitest run`) | Passed; 3 test files and 12 tests passed. |

No errors or warnings were emitted by the configured build, lint, typecheck, or test checks. The two extraneous installed packages noted above are an `npm ls` environment observation, not a failure of those checks.

## Files expected to change for Tailwind v4 integration

For a standard Tailwind v4 PostCSS integration, the expected touchpoints are:

1. `package.json` — declare the Tailwind v4 PostCSS integration dependency.
2. `package-lock.json` — update the npm lockfile to reflect that dependency.
3. `postcss.config.mjs` — add the PostCSS configuration for Tailwind v4; no PostCSS config currently exists.
4. `src/app/globals.css` — add the Tailwind v4 stylesheet entry point while preserving/reconciling the existing CSS.

`src/app/layout.tsx` already imports the global stylesheet, so it is not expected to need modification for the integration itself. `next.config.ts` is also not expected to need modification. No component migration is included in this baseline.
