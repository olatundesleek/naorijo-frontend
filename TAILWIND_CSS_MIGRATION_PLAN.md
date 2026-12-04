# Tailwind CSS Migration Plan

**Audit date:** 2026-11-23

**Scope:** Static audit of [src/app/globals.css](src/app/globals.css), the Next.js App Router source, package configuration, lockfile, and JSX class usage. No code or dependencies were modified.

**Evidence convention:** “Verified” means directly observed in source. “Assumption” means runtime behavior could not be confirmed. This plan does not assume Tailwind is already installed or that an existing Tailwind configuration exists.

## 1. Stylesheet Inventory

### Verified stylesheet inventory

| File                                       | Purpose                 | Consumers                                                                             | Scope                                                                | Reusable patterns                                                                      | Migration destination                                                                                                  |
| ------------------------------------------ | ----------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| [src/app/globals.css](src/app/globals.css) | All application styling | Root layout and every page/component through [src/app/layout.tsx](src/app/layout.tsx) | Global, component, page, responsive, animation, and utility patterns | Buttons, fields, notices, loading, page headings, empty states, cards, tables, dialogs | Tailwind theme plus primitives; preserve select page/illustration CSS in dedicated CSS if utilities become impractical |

No `.css`, `.scss`, `.sass`, `.less`, `.pcss`, or CSS module files exist outside `globals.css`.

No inline `style` objects were found in the TSX source.

### What depends on globals.css

`globals.css` is imported only at the root layout boundary, so it reaches every route:

- public marketing;
- login and account recovery;
- company registration;
- workspace selection;
- account page;
- public verification;
- company workspace;
- platform workspace.

It contains foundational and route-specific styles, but there is no mechanism in CSS that limits a selector to a route. Global selectors such as `.button`, `.field`, `.notice`, `.brand`, `.dialog`, and native element resets apply across all routes.

## 2. globals.css Breakdown

### 2.1 Root variables and theme foundation

The `:root` section defines:

- `--ink: #162a28`
- `--muted: #64716e`
- `--line: #e3e9e5`
- `--paper: #fbfcf9`
- `--surface: #fff`
- `--green: #165b4c`
- `--green-dark: #10483c`
- `--mint: #cce6d6`
- `--lime: #d7ed9f`
- `--lavender: #e7e6f4`
- `--red: #a53d39`
- `--shadow: 0 16px 50px rgba(27, 51, 45, .08)`

It also sets root font, text color, background, and optical sizing.

Recommended destination: Tailwind theme tokens plus small compatibility CSS variables retained temporarily.

### 2.2 Resets and base element styles

Verified rules include:

- `* { box-sizing: border-box; }`
- `html` smooth scrolling and scroll padding;
- `body` margin and paper background;
- anchors inherit text and remove decoration;
- buttons and form controls inherit font;
- tap-highlight removal;
- button cursor behavior;
- shared focus-visible outline;
- text selection colors.

Recommended destination:

- Tailwind Preflight for compatible reset behavior;
- small custom base CSS for smooth scroll, scroll padding, and selection;
- do not override Tailwind Preflight prematurely.

### 2.3 Fonts

The current font stack is:

```css
-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif
```

Display text separately references `"Manrope", sans-serif` in many rules.

There is no `@font-face`, Next font import, or external font link in the inspected source.

Assumption: Manrope may be available through an external environment or user-installed font, but this cannot be verified from the repository.

Recommended destination:

- configure a named Tailwind font family for the existing system stack;
- configure a named Manrope family only after a font source is added or existing availability is confirmed;
- do not add an external font dependency without an approved visual asset decision;
- temporarily preserve existing `font` declarations during migration.

### 2.4 Shared component styles

The most reusable classes are:

- `.brand`, `.brand-mark`, `.brand-period`;
- `.eyebrow`;
- `.button` and `.button-*`;
- `.text-link`;
- `.field` and field descendants;
- `.notice` and `.notice-*`;
- `.loading`, `.spinner`;
- `.page-heading`, `.heading-action`;
- `.empty-state`, `.empty-icon`.

These are reusable design patterns. They should become React primitive utility composition before the old class names are removed.

### 2.5 Marketing page styles

Marketing-specific styles include:

- `.marketing`, `.marketing-header`;
- `.hero`, `.hero-copy`, `.hero-art`;
- product illustration classes;
- `.ticker`;
- `.section`, `.how-section`;
- `.feature-section`, `.feature-grid`, `.feature-card`;
- `.trust-panel`, `.trust-symbol`;
- `.closing-cta`, `.closing-orbit`;
- `.marketing-footer`.

Scope: page-specific, despite the use of generic-looking names such as `.section`.

Recommended destination: Tailwind utilities plus small dedicated page component styling. A dedicated CSS file is optional and should only remain for complex illustration and gradient transforms.

### 2.6 Authentication, verification, and account styles

This section includes:

- auth page/card/header/footer classes;
- verification card/result classes;
- workspace chooser classes;
- profile and account card classes;
- account action classes.

Scope: a shared family, but not currently packaged as reusable React layouts.

Recommended destination:

- shared auth shell primitives;
- shared card primitives;
- account/chooser component Tailwind styling;
- verification-specific result presentation in the verification component.

### 2.7 Console/portal styles

This section includes:

- `.portal-layout`, `.portal-platform`, `.portal-sidebar`, `.portal-main`;
- `.portal-nav`, `.portal-topbar`, `.portal-content`;
- sidebar and company switcher classes;
- context bar;
- overview cards;
- data table;
- selected record;
- record summary;
- dialogs;
- portal waiting state.

Scope: shared between company and platform portals, with company/platform color overrides.

Recommended destination:

- a portal shell component with Tailwind utilities;
- separate navigation component utilities;
- shared table primitives;
- dedicated portal dialog/action styling;
- retain compatibility classes during migration.

### 2.8 Responsive styles

Three breakpoints are present:

- `1050px`;
- `760px`;
- `450px`.

They cover:

- marketing and hero layout;
- portal column/sidebar layout;
- mobile navigation;
- auth card spacing;
- feature grids;
- form stacking;
- table padding;
- overview cards;
- 450px-specific button and illustration adjustments.

The existing breakpoints are not native Tailwind breakpoints. Migrate behavior first, then decide whether exact `1050px` and `450px` values become arbitrary Tailwind breakpoints or named theme breakpoints.

### 2.9 Utility styles

Verified utility-like classes:

- `.sr-only`;
- `.status-dot`;
- `.online-indicator i`;
- `.nav-glyph`;
- `.page-number`;
- `.heading-action`.

Recommended destination: Tailwind utilities or tiny React primitives.

### 2.10 Animations and reduced-motion behavior

Animations:

- `@keyframes spin`;
- `@keyframes material-in`;
- button/row/option/dialog transitions;
- reduced-motion media query;
- reduced-transparency media query;
- increased-contrast media query.

Recommended destination:

- Tailwind animation/configuration for spin if appropriate;
- Tailwind arbitrary keyframes or a small base CSS block for `material-in`;
- retain reduced-motion and contrast CSS in base CSS;
- do not replace accessibility media queries with utility-only markup unless all states are explicitly preserved.

### 2.11 Unintended global collision risks

Global collisions are likely for:

- `.button` on marketing links and React buttons;
- `.field` on portal and public forms;
- `.notice` in auth and portal content;
- `.eyebrow` across sections and cards;
- `.brand` inside portal and public headers;
- native `button`, `input`, `select`, `textarea`, `a`, and focus rules;
- `.section` being generic;
- `.active` from portal links being an overly generic global name;
- `.dialog` being generic and potentially colliding with future UI.

## 3. CSS Classification Table

| CSS rule or section                             | Current purpose                        | Scope                    | Dependencies                               | Recommended destination                                  |
| ----------------------------------------------- | -------------------------------------- | ------------------------ | ------------------------------------------ | -------------------------------------------------------- |
| `:root` variables                               | Design tokens and platform overrides   | Global                   | Nearly every surface                       | Tailwind theme tokens; temporary compatibility variables |
| `*`, `html`, `body`, anchor/button resets       | Browser baseline                       | Global                   | Every route                                | Base CSS / Tailwind Preflight                            |
| focus-visible, selection                        | Accessibility and interaction baseline | Global                   | Links, buttons, form controls              | Base CSS with Tailwind-compatible focus utilities        |
| `.brand`, `.brand-mark`, `.brand-period`        | Brand identity                         | Shared                   | Every header and portal                    | Shared React component plus Tailwind utilities           |
| `.eyebrow`                                      | Kicker/label style                     | Shared                   | Marketing, auth, verification, portal      | Shared React primitive or Tailwind typography utilities  |
| `.button` and variants                          | Standard controls                      | Shared                   | Most routes                                | Shared React component plus Tailwind variants            |
| `.text-link`                                    | Text action links                      | Shared                   | Marketing, auth, verification              | Shared React primitive or Tailwind utilities             |
| `.field` and descendants                        | Labelled inputs                        | Shared                   | Auth, verification, portal                 | Shared React component plus Tailwind utilities           |
| `.notice` and variants                          | Alerts/status                          | Shared                   | Auth, verification, account, portal        | Shared React component plus Tailwind variants            |
| `.loading`, `.spinner`, spin keyframe           | Loading feedback                       | Shared                   | Auth, verification, portal                 | Shared React component plus Tailwind animation/theme     |
| `.page-heading`, `.heading-action`              | Page title layout                      | Shared                   | Account, chooser, portal                   | Shared React component plus Tailwind utilities           |
| `.empty-state`, `.empty-icon`                   | Empty/record states                    | Mostly portal            | Portal                                     | Shared React component plus Tailwind utilities           |
| `.marketing-*`, `.hero-*`                       | Marketing layout                       | Page-specific            | `/`                                        | Component-specific Tailwind styling                      |
| `.section`, `.how-section`, `.steps`, `.step-*` | Marketing process section              | Page-specific            | `/`                                        | Component-specific Tailwind styling                      |
| `.feature-*`, `.trust-*`                        | Marketing feature/trust sections       | Page-specific            | `/`                                        | Component-specific Tailwind styling                      |
| `.ticker`, `.closing-*`, `.marketing-footer`    | Marketing bands/footer                 | Page-specific            | `/`                                        | Component-specific Tailwind styling                      |
| `.auth-*`, `.public-header`                     | Auth shell and cards                   | Shared auth              | Login, registration, auth support          | Shared auth layout/component + Tailwind                  |
| `.verify-*`, `.result-*`                        | Verification shell/results             | Verification-specific    | `/verify`, `/verify/[publicToken]`         | Component-specific Tailwind styling                      |
| `.profile-*`, `.account-*`                      | Account identity/actions               | Account-specific         | `/account`, exported profile helpers       | Shared account primitives + Tailwind                     |
| `.chooser-*`, `.workspace-*`                    | Workspace selection                    | Account/chooser-specific | `/choose-workspace`                        | Component-specific Tailwind styling                      |
| `.portal-*` shell/navigation                    | Console layout                         | Shared company/platform  | `/workspace`, `/platform`                  | Portal React components + Tailwind                       |
| `.context-bar`, `.page-number`                  | Resource context/paging                | Feature-specific portal  | Batches, items, policies                   | Portal section components + Tailwind                     |
| `.overview-*`, `.card-icon-*`                   | Dynamic overview cards                 | Portal shared            | Company/platform overview                  | Portal card component + Tailwind                         |
| `.table-wrap`, `.data-table`, `.table-select`   | Dynamic API tables                     | Portal shared            | Most collection sections                   | Shared table component + Tailwind                        |
| `.selected-record`, `.record-summary`           | Selected/detail presentation           | Portal shared            | Members/products/batches/items and details | Portal/detail components + Tailwind                      |
| `.dialog-*`, `.action-*`, `.sr-only`            | Modals and action forms                | Shared portal/account    | Account and portal confirmations           | Shared dialog primitive + Tailwind                       |
| `@keyframes spin/material-in`                   | Loading/dialog motion                  | Shared                   | Loading/dialog                             | Tailwind animation or base CSS                           |
| `@media max-width` rules                        | Existing responsive behavior           | Global                   | Marketing/auth/portal                      | Tailwind responsive utilities/arbitrary breakpoints      |
| reduced-motion/transparency/contrast rules      | Accessibility preferences              | Global                   | Existing visual elements                   | Retain in base CSS                                       |

## 4. Design Tokens

### 4.1 Existing colors

| Existing value | Repeated purpose   | Recommended token category |
| -------------- | ------------------ | -------------------------- |
| `#162a28`      | Ink text           | Theme color `ink`          |
| `#64716e`      | Muted text         | Theme color `muted`        |
| `#e3e9e5`      | Standard border    | Theme color `line`         |
| `#fbfcf9`      | Paper/background   | Theme color `paper`        |
| `#fff`         | Surface            | Theme color `surface`      |
| `#165b4c`      | Primary green      | Theme color `green`        |
| `#10483c`      | Primary hover/dark | Theme color `green-dark`   |
| `#cce6d6`      | Mint               | Theme color `mint`         |
| `#d7ed9f`      | Lime               | Theme color `lime`         |
| `#e7e6f4`      | Lavender           | Theme color `lavender`     |
| `#a53d39`      | Danger             | Theme color `red`          |

Additional repeated semantic colors can be mapped as aliases only if they represent the same visual role. Verified examples include:

- many pale green surfaces (`#e8f1e8`, `#edf3eb`, `#f1f5ee`);
- warning/success/error palette sets in notices and result panels;
- platform lavender/sidebar colors;
- border neutrals around `#dfe7e1–#e5ebe5`.

Do not invent a full extra palette. Preserve existing values as initial token values or aliases, then consolidate only after visual parity is confirmed.

### 4.2 Fonts

- system base: `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
- display/heading: `Manrope, sans-serif`;
- monospace: `ui-monospace, SFMono-Regular, Menlo, monospace`.

Tailwind theme destination:

- `font-sans` mapped to the verified system stack;
- a named `font-display` or `font-manrope` family only after a font source exists;
- `font-mono` mapped to the existing monospace stack.

### 4.3 Font sizes and weights

Verified display and compact sizes include:

- `0.42rem`, `0.48rem`, `0.50rem`, `0.53rem`, `0.58rem`, `0.60rem`, `0.61rem`, `0.63rem`, `0.67rem`, `0.68rem`, `0.69rem`, `0.71rem`, `0.72rem`, `0.73rem`, `0.74rem`, `0.75rem`, `0.76rem`, `0.77rem`, `0.78rem`, `0.80rem`, `0.82rem`, `0.83rem`, `0.84rem`, `0.85rem`, `0.87rem`, `0.90rem`, `0.94rem`, `0.95rem`, `1rem`, `1.03rem`, `1.05rem`, `1.12rem`, `1.30rem`, `1.45rem`, `1.55rem`, `1.65rem`, `1.72rem`, `1.8rem`, `2rem`, `2.45rem`, `2.8rem`, `3rem`, `3.15rem`, `3.7rem`, `4rem`, `5rem`, `5.5rem`.

Verified font weights:

- 400;
- 500;
- 600;
- 700;
- 800.

Recommendations:

- preserve exact unusual sizes using arbitrary values first;
- gradually consolidate repeated sizes after screenshots confirm they are intentional;
- keep 400/500/600/700/800 as standard weight tokens;
- do not round existing values merely to match Tailwind defaults during parity migration.

### 4.4 Spacing

Common rem spacing patterns include:

- `0.25rem`, `0.35rem`, `0.42rem`, `0.45rem`, `0.5rem`, `0.55rem`, `0.65rem`, `0.7rem`, `0.75rem`, `0.8rem`, `0.85rem`, `0.9rem`, `1rem`, `1.2rem`, `1.35rem`, `1.5rem`, `1.6rem`, `1.7rem`, `1.8rem`, `2rem`, `2.2rem`, `2.4rem`, `2.45rem`, `3rem`, `3.6rem`, `4rem`, `4.5rem`, `6rem`, `7rem`.

Tailwind 0.25rem unit conventions can approximate these values, but arbitrary values are safer for parity migration. Theme aliases can be introduced for spacing values used repeatedly, such as `1rem`, `1.5rem`, `2rem`, `3rem`, `4rem`, `6rem`, and `7rem`.

### 4.5 Border radii

Verified repeated values:

- `0.38rem`;
- `0.5rem`;
- `0.55rem`;
- `0.65rem`;
- `0.7rem`;
- `0.72rem`;
- `0.75rem`;
- `0.8rem`;
- `0.85rem`;
- `0.9rem`;
- `0.95rem`;
- `1rem`;
- `1.15rem`;
- `1.2rem`;
- `1.3rem`;
- `1.35rem`;
- `1.55rem`;
- `1.6rem`;
- `50%`;
- `0`.

Theme destination: retain a subset of named radii for primitives, but preserve exact values as arbitrary utilities or aliases during migration.

### 4.6 Shadows

Verified shadows:

- `0 16px 50px rgba(27, 51, 45, .08)`;
- `0 24px 70px rgba(35,63,54,.17), inset 0 1px rgba(255,255,255,.9)`;
- `0 12px 35px rgba(35,63,54,.13)`;
- `0 24px 80px rgba(45,70,55,.07)`;
- `0 30px 90px rgba(14,32,25,.25)`;
- `0 5px 20px rgba(28,52,43,.025)`;
- `15px 0 50px rgba(23,43,33,.12)`;

Tailwind destination: add named origin-specific shadow tokens if the migration will retain these exact values, or arbitrary shadow utilities until components are stable.

### 4.7 Breakpoints

Verified custom breakpoints:

- `1050px`;
- `760px`;
- `450px`.

Tailwind migration options:

- preserve exact values using arbitrary variants such as `max-[1050px]:`;
- migrate to semantic breakpoint names only after behavior is documented and visual parity is confirmed;
- do not replace 1050/760/450 with Tailwind defaults simply because the defaults exist.

### 4.8 Container widths

Verified widths:

- marketing hero max `1440px`;
- general section max `1280px`;
- trust panel max `900px`;
- auth card `28rem` with `100% - 2rem` constraint;
- verification card `39rem` with `100% - 2rem` constraint;
- chooser/account content `900px`;
- portal layout sidebar `16.3rem`, then `14.5rem` at `1050px`;
- portal content max `112rem`;
- dialog max `27rem` or `33rem`;
- mobile sidebar `min(17rem, 84vw)`.

Theme destination: named max-width/container tokens for 1280/1440/112rem/900px and arbitrary utilities for route-specific constraints.

### 4.9 Repeated layout values

- sticky z-indexes: 20, 10, 50, 40, 100;
- grid sidebar widths;
- 100vh/100dvh shells;
- `clamp()` horizontal and typography patterns;
- `min(100% - 2rem, ...)` card widths;
- 1px borders;
- 1.3–1.7 line heights;
- negative and positive letter spacing.

These should remain in utilities or theme tokens only if reused enough to justify abstraction.

## 5. Class Dependency Audit

### 5.1 Shared class groups

Verified across multiple files:

| Class or class family                  | Dependency                                                    | Type                       |
| -------------------------------------- | ------------------------------------------------------------- | -------------------------- |
| `.button`, `.button-*`                 | Marketing links, `Button`, portal, verify entry               | Shared; high impact        |
| `.field`                               | `Field`, raw verification input, portal context/action forms  | Shared; high impact        |
| `.notice`, `.notice-*`                 | Login, registration, auth flow, account, verification, portal | Shared; high impact        |
| `.brand`, `.brand-*`                   | Marketing, auth, verification, account, portal                | Shared; high impact        |
| `.eyebrow`                             | Marketing, auth, verification, portal                         | Shared; medium/high impact |
| `.loading`, `.spinner`                 | Account, verification, auth provider loading states, portal   | Shared; medium/high impact |
| `.page-heading`, `.heading-action`     | Account, chooser, portal                                      | Shared; medium impact      |
| `.empty-state`, `.empty-icon`          | Portal and data-table empty cases                             | Shared within portal       |
| `.dialog`, `.dialog-*`                 | Confirmation dialog and action modal                          | Shared modal styles        |
| `.auth-*`, `.public-header`            | Auth/verification/account pages                               | Page-family shared         |
| `.portal-*`, `.sidebar-*`, `.topbar-*` | Company/platform portal                                       | Portal shared              |

### 5.2 Page-specific classes

High-confidence page-specific families:

- `/`: `.marketing`, `.hero`, `.product-card`, `.bottle`, `.ticker`, `.section`, `.how-section`, `.feature-*`, `.trust-*`, `.closing-*`, `.marketing-footer`.
- `/verify` and `/verify/[publicToken]`: `.verify-*`, `.result-*`.
- `/choose-workspace`: `.chooser-*`, `.workspace-*`.
- `/account`: `.account-*`, `.profile-*`.
- `/workspace` and `/platform`: `.portal-*`, `.sidebar-*`, `.topbar-*`, `.context-bar`, `.overview-*`, `.table-*`, `.selected-*`, `.record-*`.

### 5.3 Duplicate or overlapping class usage

Verified overlaps:

- `.auth-page`, `.verify-page`, `.chooser-page`, and `.account-page` share the same radial background via a grouped rule.
- `.profile-summary` and `.account-card` share a card layout but use separate content markup.
- `.chooser-content` and `.account-content` share a centered `900px` layout.
- `.public-header` and `.auth-header` share flex layout but differ slightly in padding rules.
- `.status-dot` and `.online-indicator i` share status-dot dimensions/color.
- `.field` and `.company-select` duplicate or overlap input styling.
- `.button` and `ActionModal`/record-action styles override shared button height/padding.

These are appropriate candidates for shared primitives, but they should remain visually distinct components rather than broad utility classes.

### 5.4 Misleading or overly generic names

Verified candidates:

- `.section` is marketing-specific but generic enough to collide globally.
- `.active` is not a standalone class in CSS, but it is used dynamically and is colliding-style adjacent to navigation.
- `.dialog` is generic and could collide with another UI system.
- `.card` does not exist, while multiple unrelated page/card names exist.
- `.nav-caption` is generic but scoped to the portal in context.
- `.content` does not exist, but `portal-content`, `chooser-content`, and `account-content` are separately named.

Recommended naming direction: preserve current names through migration compatibility, then prefer explicit names such as `origin-button`, `origin-field`, or React component classes if global names become a problem. Do not rename every class as part of the first parity pass.

### 5.5 Obsolete or low-confidence candidates

Static source search found no current JSX use for:

- `ProfileSummary` component exported from [src/components/auth-flow.tsx](src/components/auth-flow.tsx);
- `RoleSelect` component exported from [src/components/auth-flow.tsx](src/components/auth-flow.tsx);
- `.profile-summary` CSS is therefore no direct consumer found in the current TSX search, aside from a class on no rendered call site;

This is not a confirmed obsolete state: components can be imported outside the scanned source in a future entry point or generated dynamically. Do not remove them in the first migration pass.

Additional class candidates to verify with application-wide search before removal:

- `.auth-footer a`;
- `.role`-related UI if no route uses `RoleSelect`;
- `.profile-summary`;
- `.account-card` versus the actual `.account-card` is used;
- `.workspace-disabled` when disabled company IDs exist;
- `.section` if `/` is only consumer.

### 5.6 Dynamic class caveat

The following dynamic class patterns can be missed by simple exact search:

- `button-${variant}` produces `.button-primary`, `.button-secondary`, `.button-quiet`, and `.button-danger`;
- `notice-${kind}` produces `.notice-info`, `.notice-success`, `.notice-warning`, and `.notice-error`;
- `result-${presentation.kind}` produces `.result-success`, `.result-error`, `.result-warning`, and `.result-info`;
- `portal-platform` is conditionally rendered;
- `sidebar-open` is conditional;
- `row-selected` is conditional;
- `card-icon-${index}` produces card icon variants;
- `workspace-disabled` is conditional.

## 6. Batch 5 Legacy CSS Compatibility Tracker

This table is the persistent follow-up tracker for compatibility CSS. Rules listed below remain temporary until their verified final consumers migrate. Removal requires source verification plus build/CSS and focused visual-state checks.

| Legacy selector or rule                                                                    | Verified current consumers                                                                                                                                                                                                                                                      | Migration trigger                                                                                                                               | Compatibility retained                            | Status  | Removal dependencies                                                                                                                                                      |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.button` base and `.button:active`                                                        | Raw marketing anchors in `src/app/page.tsx`; verify-entry submit button in `src/components/verify-entry.tsx`; portal company-registration anchor in `src/components/portal.tsx`. React `Button` uses `button-primitive`; contextual rules use `:is(.button, .button-primitive)` | Migrate remaining raw anchors/buttons and remove `.button` compatibility CSS after contextual layout rules are migrated                         | Yes                                               | Pending | Replace remaining `.button` compatibility rules; migrate remaining raw button/Link elements; confirm shared dimensions, active state, disabled state, and platform colors |
| `.button-primary`, `.button-secondary`, `.button-quiet`, `.button-danger`, `.button-light` | Shared React `Button` no longer emits variant classes; raw `.button-primary` remains on verify-entry and `.button-light`/primary/secondary remain on marketing anchors; `Button` migrated variants use utilities                                                                | Migrate verify-entry and marketing anchors, then remove variant rules no longer referenced                                                      | Yes                                               | Pending | Check all variants and platform primary/hover colors; secondary and platform increased-contrast border; danger hover; verify no `.button-*` remains in JSX                |
| `.heading-action .button`                                                                  | No live selector exists; `src/components/primitives.tsx` uses the `.heading-action` utility wrapper and React `Button` uses `button-primitive`                                                                                                                                  | Final migration of heading actions and any remaining shared Button contextual hooks                                                             | Yes (only if migrated consumers require it later) | Removed | No current CSS rule is present; reintroduce only after evidence proves a real layout override is needed                                                                   |
| `.portal-wait > .page-heading`                                                             | No live selector exists; `.portal-wait` is used in account/portal loading and access states, while PageHeading is rendered separately through utility styling                                                                                                                   | Portal wait shell and PageHeading final migration                                                                                               | Yes (no rule exists)                              | Removed | Confirm `.portal-wait` layout after portal shell migration; verify loading/access branches                                                                                |
| `.field` and descendants (`input`, `select`, `textarea`, `.field-error`)                   | Raw labelled token input in `src/components/verify-entry.tsx`; legacy descendant rules also cover unmigrated raw/company selects                                                                                                                                                | Migrate verify-entry and company/raw form controls                                                                                              | Yes                                               | Pending | Preserve exact border, hover, focus ring, invalid, hint/error, increased-contrast, and platform text behavior; remove only after source search has no legacy consumer     |
| `.eyebrow` base and contextual overrides                                                   | Raw marketing and auth/verification/portal markup in `src/app/page.tsx`, login/register/auth-flow/verification/portal source; PageHeading and Dialog use migrated utilities but other components and many contextual selectors remain                                           | Migrate remaining raw eyebrow consumers and remove base/contextual rules only after final consumer migration                                    | Yes                                               | Pending | Verify `.hero-copy`, `.closing-cta`, `.result-panel`, `.selected-record`, `.selected-details`, and dialog contextual colors/margins                                       |
| `.verify-form .button`                                                                     | Verify-entry and verification form submit buttons are in unmigrated verification layouts                                                                                                                                                                                        | Migrate verification layout and shared submit-button usage                                                                                      | Yes                                               | Pending | Verify desktop/mobile full-width behavior, height, field alignment, and remaining raw button compatibility                                                                |
| `.context-bar .button`, `.context-bar .field-control`, `.record-actions .button`           | Portal context bar and record action controls in `src/components/portal.tsx`                                                                                                                                                                                                    | Migrate portal context and record action layouts                                                                                                | Yes                                               | Pending | Verify compact `2.5rem`/`2.4rem` heights, padding, responsive flex behavior, and platform theme colors                                                                    |
| `.form-stack > .button`, `.hero-actions .button`                                           | Auth form submit controls and marketing hero/header actions                                                                                                                                                                                                                     | Migrate auth form stacks and marketing hero/action markup                                                                                       | Yes                                               | Pending | Verify full-width mobile behavior and exact hero/min-height/padding overrides; retain until raw marketing anchors and React Button contexts are gone                      |
| Increased-contrast `.field`/`.button-secondary` rule                                       | Legacy fallback for unmigrated field controls and secondary buttons in `src/app/globals.css`                                                                                                                                                                                    | Remove when final consumers of both selectors migrate; migrated Field/SelectField and secondary React Button now use `contrast-more:` utilities | Yes                                               | Pending | Keep `prefers-contrast: more` compatibility; verify migrated utilities and legacy fallback yield `#71847a` consistently                                                   |

### Batch 5 status

- `Button` shared primitive: migrated to Tailwind utilities for layout, typography, variants, hover, active, disabled, and native props. It now uses `button-primitive`; `.button` remains only for live raw-element and compatibility CSS. Contextual selectors cover both hooks.
- `Field` and `SelectField`: hardcoded component colors replaced with semantic `field-*` custom-property aliases. Legacy `.field` CSS remains for verify-entry and raw/company form controls.
- `eyebrow`, portal wait, and heading action: no CSS rule was found in live source for `.portal-wait > .page-heading` or `.heading-action .button`; their statuses are marked Removed/Not present rather than assumed to exist.
- Future removals: remove only the final consumer's compatibility rule, then update this table to Removed and run build, lint, typecheck, tests, and generated-CSS/selector checks.

These are active classes and must not be classified as obsolete by static text alone.

### Batch 6 Shared Dialog Migration Tracker

| Legacy selector or rule                                                                                                                                                        | Verified current consumers                                                                               | Migration result                                                                                                                                                                         | Compatibility retained | Status                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ---------------------------------------------------------- |
| `.dialog-backdrop`, `.dialog`, `.dialog h2`, `.dialog > p:not(.eyebrow)`, `.dialog-close`, `.dialog-actions`, `.action-dialog`, `.action-form`, `.action-form .dialog-actions` | `ActionModal` in `src/components/portal.tsx`; shared confirmation `Dialog` no longer emits these classes | Shared confirmation presentation migrated to Tailwind utilities. Portal action form remains a distinct unmigrated dialog and is the only remaining consumer of this compatibility family | Yes                    | Pending; remove after the portal action dialog is migrated |
| `@keyframes material-in`                                                                                                                                                       | Shared confirmation Dialog and portal `ActionModal` through legacy `.dialog`                             | Motion keyframe remains because the portal action dialog still depends on it; shared confirmation Dialog also preserves the name via the Tailwind arbitrary animation utility            | Yes                    | Pending; remove only with the final legacy dialog consumer |
| Global reduced-motion rule                                                                                                                                                     | Shared confirmation and portal dialogs, plus all application elements                                    | Unchanged; preserves global animation and transition suppression for both dialogs                                                                                                        | Yes                    | Required                                                   |

- Shared confirmation Dialog: props, state ownership, overlay click cancellation, close button, focus trap, Escape handling, Tab wrapping, dialog ARIA roles, labels, and descriptions remain unchanged. The only markup change is presentation-class composition.
- Migrated shell utilities preserve the `27rem` width, `90vh`/`52rem` maximum, `1.7rem` padding, border, radius, shadow, close control, heading, body, footer, and action spacing.
- Legacy dialog selectors are retained because source verification found live portal consumers. No Dialog CSS rule was removed in this batch.
- Semantic `dialog-*` theme aliases and `shadow-dialog` were added in `globals.css` for the shared confirmation shell; platform theme behavior and increased-contrast borders remain available through existing theme/custom-property patterns.

### Final S1 Shared Primitive Inventory

| Primitive               | Status                                       | Presentation and compatibility evidence                                                                                                                                                                                                                                                       |
| ----------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Brand`                 | Migrated                                     | Shared markup uses Tailwind utilities for the link, mark, wordmark, and period. The base `.brand`, `.brand-mark`, and `.brand-period` rules were removed; `.sidebar-brand .brand` and `.sidebar-brand .brand-mark` remain as contextual portal overrides.                                     |
| `Button`                | Migrated; compatibility pending              | Shared layout, variants, states, native props, and `twMerge` behavior use Tailwind utilities and semantic tokens. Legacy `.button`, `.button-*`, contextual `:is(.button, .button-primitive)`, and increased-contrast rules remain for raw marketing/verify/portal markup and portal layouts. |
| `Field` / `SelectField` | Migrated; compatibility pending              | Shared controls use Tailwind and `field-*` aliases. Legacy `.field` descendants remain for raw verification and portal/company controls.                                                                                                                                                      |
| `Notice`                | Migrated; compatibility pending              | Shared variants use Tailwind notice aliases. Legacy `.notice` compatibility is still tracked for unmigrated auth/portal/raw markup.                                                                                                                                                           |
| `Loading` / Spinner     | Migrated                                     | Shared `Loading` uses Tailwind utilities and an arbitrary `spin` animation. Legacy `@keyframes spin` remains the shared/global motion dependency until compatibility consumers are reconciled.                                                                                                |
| `PageHeading`           | Migrated                                     | Shared heading, description, action, and responsive layout use Tailwind utilities; legacy PageHeading compatibility and contextual CSS remain pending only for unmigrated page markup.                                                                                                        |
| `EmptyState`            | Migrated                                     | Shared panel, icon, heading, and copy use Tailwind utilities and existing surface/theme values. No dedicated legacy EmptyState consumer was found.                                                                                                                                            |
| `Dialog`                | Shared confirmation migrated; portal pending | Shared confirmation `Dialog` uses Tailwind and semantic dialog aliases. Portal `ActionModal` still uses `.dialog-backdrop`, `.dialog`, `.action-dialog`, `.dialog-close`, `.dialog-actions`, and `.action-form`; those compatibility rules remain retained.                                   |

### Final S1 Legacy Compatibility Reconciliation

| Legacy selector or rule                                                                    | Actual remaining consumers                                                                                     | Why it remains                                                                                   | Migration trigger                                                                                | Status                       |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ---------------------------- |
| `.brand` and `.brand-mark` base rules                                                      | None                                                                                                           | Shared `Brand` markup now owns presentation with utilities and compatibility hooks.              | Base declarations removed; only contextual `.sidebar-brand` overrides remain.                    | Removed                      |
| `.brand-period` base rule                                                                  | None                                                                                                           | Shared `Brand` now uses `text-brand-period`.                                                     | Base declaration removed.                                                                        | Removed                      |
| `.sidebar-brand .brand`, `.sidebar-brand .brand-mark`                                      | `Brand` rendered inside `.sidebar-brand` in `src/components/portal.tsx`                                        | Preserve the portal sidebar's `1.34rem` wordmark and `1.8rem`/`1.55rem` mark override.           | Add equivalent portal/Brand responsive utilities when the portal shell migrates.                 | Retained                     |
| `.button`, `.button:active`, `.button:disabled`                                            | Raw marketing/verify and portal markup; React `Button` uses `button-primitive` and contextual `:is(...)` hooks | Raw elements and layout contexts still rely on compatibility sizing/states.                      | Migrate remaining raw buttons and contextual portal/marketing layouts.                           | Retained                     |
| `.button-primary`, `.button-secondary`, `.button-quiet`, `.button-danger`, `.button-light` | Raw verify/marketing/portal markup                                                                             | Variant rules remain live for raw markup; shared React variants no longer emit these classes.    | Migrate all raw markup and remove only confirmed dead variant rules.                             | Retained                     |
| `.field` and descendants                                                                   | Raw verification fields and unmigrated portal/company form controls                                            | Preserve legacy label/input/textarea/select borders, focus, errors, and contrast fallback.       | Complete verification and portal form migrations.                                                | Retained                     |
| `.notice` and notice variants                                                              | Authentication, verification, account, and portal markup using legacy notice classes or compatibility contexts | No evidence supports removal while unmigrated consumers remain.                                  | Complete notice consumer migration.                                                              | Retained                     |
| `.loading`, `.spinner`                                                                     | Existing loading markup compatibility hooks, where present                                                     | Base loading presentation is not yet fully removed across all routes.                            | Complete Loading and remaining raw loading shell migration.                                      | Retained if consumers remain |
| `.dialog-*`, `.action-*`, `@keyframes material-in`                                         | Portal `ActionModal` in `src/components/portal.tsx`                                                            | Shared confirmation is migrated, but `ActionModal` and its form still require the legacy family. | Migrate portal `ActionModal`; then remove only verified dialog compatibility rules and keyframe. | Retained                     |
| Increased-contrast `.button-secondary` and `.field` rules                                  | Unmigrated secondary raw buttons and field controls                                                            | Preserve increased-contrast fallback until raw consumers migrate.                                | Migrate raw field and button consumers, then verify utility `contrast-more:` parity.             | Retained                     |

- Brand base selector removal is source-verified: no raw `.brand`, `.brand-mark`, or `.brand-period` markup remains outside the shared component, and the component no longer depends on the base declarations.
- Button hardcoded shared variant literals are replaced by semantic `button-*` theme aliases. Exact values were preserved: secondary border `#dce5df`, hover border `#becfc4`, background `rgba(255,255,255,.82)`, hover background `#f1f6f1`, and danger hover `#87302d`.
- This reconciliation does not migrate authentication, portal `ActionModal`, or any page-level primitive consumer.

## 6.1 Tailwind Implementation Strategy

### 6.1 Current build setup

Verified:

- Next.js `16.4.6`;
- React `19.0.0`;
- TypeScript;
- no Tailwind package in [package.json](package.json);
- no Tailwind config file;
- no PostCSS config file;
- no Tailwind import in [src/app/globals.css](src/app/globals.css);
- no Tailwind package entry in the lockfile;
- PostCSS itself is present transitively through build tools, but Tailwind is not.

Therefore no Tailwind integration exists today.

### 6.2 Recommended Tailwind generation

For Next.js 16, the appropriate modern approach is Tailwind CSS v4 with `tailwindcss` and `@tailwindcss/postcss`, plus `postcss.config.mjs`.

This is a recommendation, not a project assumption. The project should not add a v3 `tailwind.config.js` configuration or `postcss.config.js` setup before confirming the approved package version.

During migration, the expected v4 setup model is:

- `tailwindcss` dependency;
- `@tailwindcss/postcss` dependency;
- a PostCSS config exporting the Tailwind PostCSS plugin;
- `@import "tailwindcss";` in `globals.css` or a deliberately ordered first line;
- theme variables under Tailwind v4 `@theme` where appropriate.

No package or setup file should be added until the migration plan is approved.

### 6.3 Theme migration

In Tailwind v4, the existing variables should first be mirrored in `@theme` or as plain CSS compatibility variables.

Recommended initial groups:

- colors: ink, muted, line, paper, surface, green, green-dark, mint, lime, lavender, red;
- fonts: sans, display, mono;
- breakpoints: exact existing 450/760/1050 values where useful;
- shadows: exact origin primitives;
- radii: named reusable values;
- container: marketing and portal values.

Do not define every unique CSS value as a theme token. Define tokens only for repeated design roles or reusable primitives.

### 6.4 Global CSS handling

A safe coexistence order is:

1. add Tailwind imports/build setup;
2. run a baseline build and visual comparison;
3. preserve `globals.css` unchanged except for the Tailwind import;
4. add Tailwind utilities to existing components while retaining current CSS classes;
5. remove old rules only after every consumer is verified;
6. move remaining foundational base styles to `@layer base` or base CSS;
7. remove compatibility variables only after all direct uses are migrated.

Do not place existing marketing/portal CSS into Tailwind `@apply` wholesale. Utilities plus React primitive extraction are less risky for the first pass.

### 6.5 Component conventions

Recommended:

- one React primitive owns one visual role;
- class merging is explicit and predictable;
- state/variant changes generate Tailwind classes from a controlled component map;
- existing CSS compatibility classes remain until the consumer migration is complete;
- Tailwind does not control business logic or API state.

Example migration model:

- `Button` owns variant maps;
- `Field` owns label/input/error layout;
- `Notice` owns semantic variants;
- `Dialog` owns focus behavior and Tailwind visual shell;
- `DataTable` owns markup and responsive overflow behavior;
- `Portal` owns state and routes but not raw visual CSS rule strings.

No class-name string assembly should depend on untrusted API values.

### 6.6 Responsive conventions

Recommended:

- keep existing custom breakpoints as the first parity source;
- use Tailwind responsive prefixes or arbitrary variants;
- verify 1050, 760, and 450 behavior explicitly;
- treat `dvh` and fixed sidebar dimensions as browser compatibility checks;
- preserve the portal mobile drawer with Tailwind transform/state utilities;
- retain media query fallbacks for reduced motion, reduced transparency, and increased contrast.

Do not define Tailwind breakpoint classes based only on Tailwind defaults. If Tailwind defaults differ, exact existing visuals will shift.

### 6.7 Dark mode

Verified: no application dark mode is implemented.

The platform portal has a different lavender theme, but this is mode-specific class styling, not dark mode.

Recommended:

- do not add dark mode before it is approved as a product feature;
- migrate the existing platform theme with explicit `portal-platform` variables/classes;
- do not connect this theme to `prefers-color-scheme` accidentally;
- if dark mode is later approved, introduce a single theme strategy rather than separate ad hoc selectors.

### 6.8 Preflight risk

Tailwind v4 includes Tailwind Preflight behavior. This can alter:

- heading margins;
- paragraph margins;
- button inheritance;
- border styles;
- table borders;
- native form controls.

Because `globals.css` already defines many of these resets and descendants, run Preflight and existing CSS side-by-side for at least one migration slice. Remove old reset rules only after side-by-side parity is demonstrated.

## 7. Safe Migration Order

### Phase 1: Baseline

- add no visual changes yet;
- capture desktop/mobile screenshots of public and authenticated routes;
- record route list and breakpoints;
- run build, lint, typecheck, and tests;
- save baseline screenshots for 1440px desktop and a mobile viewport.

Prerequisite: approved Tailwind version and package setup.

### Phase 2: Install Tailwind build support

No code changes are approved until this plan is accepted.

After approval:

- install Tailwind v4/PostCSS packages;
- add PostCSS configuration;
- add the Tailwind import;
- keep existing `globals.css` rules unchanged;
- run build and baseline visual smoke test.

### Phase 3: Add compatibility theme tokens

- add existing CSS variables or Tailwind `@theme` mappings;
- preserve exact existing values;
- add font, shadow, radius, breakpoint, and container tokens only after deciding their names;
- retain the old `:root` variables for compatibility.

### Phase 4: Migrate foundational primitives

Migrate one primitive at a time:

1. `Button`;
2. `Field` and `SelectField`;
3. `Notice`;
4. `Loading`;
5. `Brand`;
6. `PageHeading`;
7. `EmptyState`.

Keep existing class names until the component and every consumer are verified.

Acceptance criteria:

- every state and variant matches screenshots;
- focus rings and accessibility roles remain;
- native form attributes remain intact;
- no global selector is removed before all consumers pass.

### S2 Batch 1 - `/login` Migration Result

**Status:** Migrated presentation; authentication behavior and shared compatibility CSS preserved.

- [src/app/login/page.tsx](src/app/login/page.tsx) now uses Tailwind utilities for the auth page shell, header, card, mark, heading/copy, form stack, forgot-password link, submit layout, divider, supporting text, small links, and footer.
- Existing `Brand`, `Field`, `Button`, and `Notice` primitives remain in use. Login behavior, API calls, payloads, cookie/CSRF handling, membership routing, redirect/query handling, expired-session handling, and loading/error state ownership were not changed.
- Login presentation uses the existing `760px` and `450px` responsive boundaries through Tailwind arbitrary `max-[760px]:` and `max-[450px]:` variants rather than changing to Tailwind default breakpoints.
- Legacy selectors removed: none. The login presentation no longer owns `.auth-page`, `.auth-header`, `.auth-card`, `.auth-mark`, `.auth-copy`, `.form-stack`, `.auth-inline-link`, `.auth-divider`, `.auth-footnote`, `.auth-small-link`, or `.auth-footer` selectors, but these compatibility rules remain in `globals.css` because registration, account support, verification/account shells, and/or other raw markup still consume them.
- Retained auth compatibility dependencies: `.auth-*`, `.public-header`, `.form-stack`, `.eyebrow`, shared primitive compatibility rules (`.field`, `.button`, `.notice`), and the auth radial background group. Login does not require new design tokens; it uses existing `brand`, `foreground-muted`, and Origin surface/theme values.
- Remaining login compatibility dependencies: none specific to the route beyond the shared auth and primitive selectors listed above. `/login` is migrated, while the authentication surface as a whole is not migrated.

### S2 Batch 2 - `/register-company` Migration Result

**Status:** Migrated presentation; registration behavior and shared compatibility CSS preserved.

- [src/app/register-company/page.tsx](src/app/register-company/page.tsx) now uses Tailwind utilities for the auth page shell, header, card, mark, eyebrow, heading/copy, form stack, submit layout, footnote, divider, sign-in link, and footer.
- Existing `Brand`, `Field`, `Button`, and `Notice` primitives remain in use. Registration state, native field attributes, company-name validation, API request payload, success/error rendering, busy and disabled states, and navigation behavior were not changed.
- Registration presentation uses the existing `760px` and `450px` responsive boundaries through Tailwind arbitrary `max-[760px]:` and `max-[450px]:` variants rather than changing to Tailwind default breakpoints.
- Legacy selectors removed: none. The registration presentation no longer owns `.auth-page`, `.auth-header`, `.auth-card`, `.auth-mark`, `.auth-copy`, `.form-stack`, `.auth-footnote`, `.auth-divider`, `.auth-small-link`, or `.auth-footer`, but these compatibility rules remain in `globals.css` because login support, account support, and other unmigrated auth markup still consume them.
- Retained auth compatibility dependencies: `.auth-*`, `.public-header`, `.form-stack`, `.eyebrow`, and shared primitive compatibility rules (`.field`, `.button`, `.notice`). `/register-company` is migrated, while the authentication surface as a whole remains unmigrated.

### S2 Batch 3 - `/forgot-password` Migration Result

**Status:** Migrated presentation for the forgot-password variant of `AuthFlow`; password recovery behavior and compatibility CSS for other auth flows preserved.

- [src/components/auth-flow.tsx](src/components/auth-flow.tsx) now selects Tailwind presentation utilities when `flow === "forgot-password"`, matching the login and registration shell, card, mark, eyebrow, heading, copy, form, divider, links, and footer while leaving legacy presentation active for other `AuthFlow` variants.
- Existing `Brand`, `Field`, `Button`, and `Notice` primitives remain in use. Forgot-password endpoint, POST payload, busy state, field errors, success/error notices, and navigation behavior were not changed.
- The migration preserves the existing `760px` and `450px` responsive boundaries through Tailwind arbitrary `max-[760px]:` and `max-[450px]:` variants.
- Legacy selectors removed: none. Shared auth compatibility selectors remain for the reset, verification, invitation, chooser, and account routes that still depend on them.
- Brand hover interactions use the existing derived `text-brand-hover` semantic utility; no forgot-password brand hover hardcode was introduced.

### S2 Batch 4 - `/reset-password` Migration Result

**Status:** Migrated presentation through a shared Tailwind auth shell reused by forgot-password and reset-password; reset workflow behavior preserved and legacy auth-flow variants unchanged.

- [src/components/auth-flow.tsx](src/components/auth-flow.tsx) now exports no additional business abstraction; it contains a focused `AuthTailwindShell` for the two password recovery routes, with workflow content and forms remaining in `AuthFlow`.
- `/forgot-password` and `/reset-password` share the Tailwind page shell, header, card, mark, account-support eyebrow, heading, copy, form spacing, notices, divider, support links, footer, and derived `text-brand-hover` utility.
- `/reset-password` continues to receive `initialToken` from `useSearchParams()`, initialize the reset-token field with it, POST `{ token, password }` to `/auth/reset-password`, preserve busy/error/field-error/success states, and redirect to `/login` after 1200 ms.
- Legacy presentation remains active for verification, resend-verification, and invitation acceptance. Shared auth compatibility CSS remains retained for those routes.
- Legacy selectors removed: none.

### S2 Batch 5 - Remaining `AuthFlow` Routes

**Status:** All five `AuthFlow` variants now use `AuthTailwindShell`; the legacy `AuthFlow` presentation branch has been removed.

- Migrated routes: `/forgot-password`, `/reset-password`, `/verify-email`, `/resend-verification`, and `/invitations/accept`.
- The shared shell uses Tailwind utilities and semantic theme tokens, including derived `text-brand-hover`; internal support links use Next.js `Link`.
- Reset and invitation token extraction remains in their route entry points and passes `initialToken` to `AuthFlow`. Verify-email and resend-verification remain without a route-derived token.
- Existing endpoints, POST payloads, field state, validation, field-error mapping, success messages, busy/disabled states, and redirect timing are unchanged.
- Legacy auth presentation removed from `AuthFlow`: `.auth-page`, `.auth-header`, `.auth-card`, `.auth-mark`, `.auth-copy`, `.auth-divider`, `.auth-small-link`, and `.auth-footer` no longer have live `AuthFlow` consumers.
- Source-verifiable CSS cleanup: removed the unused auth-shell declarations and their 760px/450px compatibility overrides. Retained `.auth-page` as compatibility for chooser loading/fallback surfaces, `.public-header` for verification/account/chooser headers, and `.form-stack` for the portal action form. Legacy `.auth-*` rules not verified as unused remain under compatibility review rather than broad cleanup.

### Phase 5: Migrate auth and account pages

Recommended route order:

1. `/login`;
2. `/register-company`;
3. `/forgot-password`;
4. `/reset-password`;
5. `/verify-email`;
6. `/resend-verification`;
7. `/invitations/accept`;
8. `/choose-workspace`;
9. `/account`.

Keep `AuthFlow` behavior unchanged and migrate class composition only after its primitives are stable.

### Phase 6: Migrate public verification and marketing

Migrate verification before marketing:

1. `/verify`;
2. `/verify/[publicToken]`;
3. `/`.

Marketing has the largest bespoke CSS surface and the product illustration. It is easier to isolate after shared primitives and auth styles are stable.

### Phase 7: Migrate the portal shell

Before section classes:

1. fixed/desktop layout;
2. sidebar;
3. topbar;
4. mobile navigation;
5. company/platform theme variables;
6. page headings and context bars;
7. tables, record summaries, and dialogs;
8. one portal section at a time.

Do not migrate all `/workspace` and `/platform` sections simultaneously.

### Phase 8: Remove compatibility CSS

Only remove rules after:

- every JSX consumer is migrated;
- dynamic classes are accounted for;
- desktop/mobile parity is approved;
- focus, error, loading, and dialog states pass;
- no CSS rule is reported as used only by a compatibility class.

Start with unshared page sections, then primitive families, and last remove broad native-element resets.

## 8. Migration Risk Analysis

### 8.1 Global CSS collisions

Risk: high.

Existing broad names include `.button`, `.field`, `.notice`, `.brand`, `.dialog`, `.section`, `.active`, and native element selectors.

Mitigation:

- preserve compatibility classes;
- migrate primitive components first;
- scope new Tailwind markup explicitly;
- use variant maps rather than dynamically constructing global class names;
- remove broad global rules last.

### 8.2 Specificity conflicts

Risk: medium/high.

Examples:

- `.context-bar .field input` is more specific than `.field input`;
- `.record-actions .button` overrides shared button sizing;
- `.verify-footnote` uses `!important`;
- `.auth-header a:hover` overlaps `.text-link:hover`.

Mitigation:

- use component-specific Tailwind classes rather than relying on generic overrides;
- avoid increasing specificity as an accident of utility migration;
- remove `.verify-footnote`'s `!important` only after its exact styles are represented on the verification component;
- test hover and active states in both old and new implementations.

### 8.3 Tailwind Preflight conflicts

Risk: medium.

Preflight can reset margins and native controls differently than the current rules.

Mitigation:

- baseline both desktop and mobile before migration;
- keep existing reset rules through the first phase;
- migrate native form components before removing form reset rules;
- visually test tables and headings specifically.

### 8.4 Premature style removal

Risk: high.

Some classes are dynamically assembled and could appear unused to a simple search:

- button variants;
- notice/result variants;
- portal platform/sidebar states;
- selected row;
- card icon variants.

Mitigation:

- maintain a dynamic-class inventory;
- do not remove CSS based on grep only;
- retain compatibility selectors until runtime or component tests cover each state.

### 8.5 Shared primitive regressions

Risk: high.

A `Button`, `Field`, `Notice`, or `Brand` change affects most routes.

Mitigation:

- migrate one primitive and leave old CSS active;
- use visual snapshot comparison;
- test each variant;
- keep a component-level parity checklist.

### 8.6 Portal and responsive regressions

Risk: high.

The portal uses:

- a desktop fixed sidebar;
- a mobile slide-in drawer;
- sticky topbar;
- dynamic table widths;
- exact 1050/760/450 breakpoints;
- `dvh`;
- 100%/minmax layouts.

Mitigation:

- migrate the shell without changing React state;
- test company and platform themes;
- test open/closed mobile sidebar;
- test long and empty API values;
- preserve scrollbar behavior and table horizontal overflow;
- do not change breakpoint values during parity.

### 8.7 Platform theme variable conflicts

Risk: medium.

`.portal-platform` overrides `--sidebar`, `--green`, and `--green-dark` for descendants.

Mitigation:

- preserve explicit company/platform theme boundaries;
- mirror existing overrides as component variants;
- do not create a global dark-mode branch for this platform color mode.

### 8.8 Marketing illustration regressions

Risk: medium/high.

The marketing page uses custom radial gradients, transforms, absolute positioning, fixed illustration dimensions, and backdrop blur.

Mitigation:

- migrate after simpler routes;
- retain exact arbitrary values for parity;
- add dedicated CSS temporarily if utility clutter would obscure layout;
- test 450px, 760px, 1050px, and wide desktop widths.

### 8.9 Third-party styling

Risk: low for current dependencies.

No third-party UI/component library is present. The code uses Next.js, React, and native controls.

Residual risk: Tailwind Preflight and broad native element resets are the equivalent styling surface to monitor.

### 8.10 Accessibility regressions

Risk: medium.

Potential areas:

- focus-visible outlines;
- modal focus trapping;
- dialog Escape/Tab behavior;
- notice roles;
- native labels;
- high-contrast media query;
- reduced-motion behavior;
- mobile menu controls.

Mitigation:

- style migration must not change markup roles or focus behavior;
- test keyboard navigation;
- test screen-reader status roles;
- keep reduced-motion and contrast rules intact.

## 9. Recommended File Organization After Migration

A safe staged structure would be:

```text
src/
  app/
    globals.css
    layout.tsx
  components/
    primitives/
      Brand.tsx
      Button.tsx
      Field.tsx
      Notice.tsx
      Loading.tsx
      PageHeading.tsx
      EmptyState.tsx
      Dialog.tsx
  features/
    auth/
    verification/
    account/
    marketing/
    portal/
```

The precise split should not happen before the Tailwind primitives are stable. Keep route behavior unchanged during the styling migration.

## 10. Coexistence Rules

1. Existing global CSS remains authoritative until each replacement is proven.
2. Migrated components keep old compatibility classes for one migration cycle.
3. Tailwind utilities are added before old rules are removed.
4. Visual parity is checked at existing breakpoints.
5. Dynamic states are included in parity tests.
6. Primitive variants are not represented by arbitrary JSX classes without an approved component map.
7. No marketing or page-specific CSS is moved to a broad global utility layer.
8. No Tailwind package or build setup is added until the plan is approved.

## 11. Acceptance Criteria

The migration should be considered complete only when:

- build, lint, typecheck, and tests pass;
- public marketing matches baseline at wide, tablet, and mobile widths;
- login, registration, recovery, and invitation flows preserve layout and states;
- public verification preserves loading, success, warning, error, and unknown states;
- account and workspace chooser preserve navigation;
- company and platform portals preserve desktop and mobile navigation;
- role-specific controls are unchanged;
- tables handle overflow and dynamic API fields;
- dialogs preserve focus, Escape, Tab, cancellation, and confirmation behavior;
- reduced-motion, reduced-transparency, and high-contrast behavior is preserved;
- global CSS removal is complete only after consumers are verified.

## 12. Final Recommendation

Use Tailwind CSS v4 in coexistence mode with the existing stylesheet for the first migration phase. Preserve exact existing values, including custom breakpoints and unusual rem values, using theme tokens or arbitrary utilities during parity migration.

Start with the Tailwind build setup and primitives, then migrate auth/account routes, public verification, marketing, and finally the portal. Do not remove `globals.css` or broad selectors until all route-specific and dynamic states have been visually and behaviorally verified.
