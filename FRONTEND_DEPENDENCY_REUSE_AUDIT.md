# Frontend Dependency and Reuse Audit

**Audit date:** 2026-11-23

**Purpose:** Map routes to components, identify reuse and migration impact, and establish a safe Tailwind migration order.

**Scope:** Current `src/app`, `src/components`, `src/lib`, root layout, and `src/app/globals.css`. This is a static source audit: no files were modified and no backend or browser runtime was available.

## 1. Route-to-Component Mapping

Every route is wrapped in [src/app/layout.tsx](src/app/layout.tsx), which renders `AuthProvider` around the route. There is no nested layout component under `src/app`; all feature layouts are implemented by page or shared component markup.

### `/`

**Route:** `/`

**Page:** [src/app/page.tsx](src/app/page.tsx), `HomePage`

**Layout:** root layout from [src/app/layout.tsx](src/app/layout.tsx)

**Child components:** none explicitly imported except `Brand`

**Shared components:**

- `Brand`
- `.button`, `.text-link`, and marketing globals from `primitives.css`-equivalent global CSS

**Unique page implementation:** all marketing sections and marketing JSX are unique to this page.

**Status:** 1 page-specific implementation, 1 shared component.

### `/login`

**Route:** `/login`

**Page:** [src/app/login/page.tsx](src/app/login/page.tsx), `LoginPage`

**Layout:** root layout

**Child components:** `Brand`, `Button`, `Field`, `Notice`

**Shared components:**

- `Brand`
- `Button`
- `Field`
- `Notice`

**Unique implementation:** login form state and routing logic.

**Status:** 4 shared primitives, no custom child component declared in a separate file.

### `/register-company`

**Route:** `/register-company`

**Page:** [src/app/register-company/page.tsx](src/app/register-company/page.tsx), `RegisterCompanyPage`

**Layout:** root layout

**Child components:** `Brand`, `Button`, `Field`, `Notice`

**Shared components:**

- `Brand`
- `Button`
- `Field`
- `Notice`

**Unique implementation:** company registration payload and success/error state.

**Status:** page-specific form behavior plus shared primitives.

### `/forgot-password`

**Route:** `/forgot-password`

**Page:** [src/app/forgot-password/page.tsx](src/app/forgot-password/page.tsx)

**Layout:** root layout

**Child component:** `AuthFlow` with `flow="forgot-password"`

**Shared components inside `AuthFlow`:** `Brand`, `Field`, `Button`, `Notice`, links

**Unique implementation:** none outside `AuthFlow`; route is a thin wrapper.

### `/reset-password`

**Route:** `/reset-password`

**Page:** [src/app/reset-password/page.tsx](src/app/reset-password/page.tsx)

**Layout:** root layout

**Child components:** `Suspense`, `AuthFlow`

**Shared components inside `AuthFlow`:** `Brand`, `Field`, `Button`, `Notice`

**Unique implementation:** `useSearchParams` token extraction and Suspense fallback.

### `/verify-email`

**Route:** `/verify-email`

**Page:** [src/app/verify-email/page.tsx](src/app/verify-email/page.tsx)

**Layout:** root layout

**Child component:** `AuthFlow` with `flow="verify-email"`

**Shared components inside `AuthFlow`:** `Brand`, `Field`, `Button`, `Notice`

**Unique implementation:** route mapping to shared auth flow copy and endpoint.

### `/resend-verification`

**Route:** `/resend-verification`

**Page:** [src/app/resend-verification/page.tsx](src/app/resend-verification/page.tsx)

**Layout:** root layout

**Child component:** `AuthFlow` with `flow="resend-verification"`

**Shared components inside `AuthFlow`:** `Brand`, `Field`, `Button`, `Notice`

**Unique implementation:** none outside `AuthFlow`.

### `/invitations/accept`

**Route:** `/invitations/accept`

**Page:** [src/app/invitations/accept/page.tsx](src/app/invitations/accept/page.tsx)

**Layout:** root layout

**Child components:** `Suspense`, `AuthFlow`

**Shared components inside `AuthFlow`:** `Brand`, `Field`, `Button`, `Notice`

**Unique implementation:** invitation token extraction from the query string.

### `/verify`

**Route:** `/verify`

**Page:** [src/app/verify/page.tsx](src/app/verify/page.tsx)

**Layout:** root layout

**Child component:** `VerifyEntry`

**Shared components inside `VerifyEntry`:** `Brand`, button/field markup using global button and field CSS

**Unique implementation:** public token entry and navigation to `/verify/[publicToken]`.

### `/verify/[publicToken]`

**Route:** `/verify/[publicToken]`

**Page:** [src/app/verify/[publicToken]/page.tsx](src/app/verify/[publicToken]/page.tsx)

**Layout:** root layout

**Child component:** `VerificationForm`

**Shared components inside `VerificationForm`:** `Brand`, `Button`, `Field`, `Loading`, `Notice`

**Unique implementation:** verification status presentation and API submission logic.

### `/choose-workspace`

**Route:** `/choose-workspace`

**Page:** [src/app/choose-workspace/page.tsx](src/app/choose-workspace/page.tsx)

**Layout:** root layout

**Child components:** `Brand`, `Loading`, `PageHeading`

**Shared components:** `Brand`, `Loading`, `PageHeading`

**Unique implementation:** workspace option cards, membership routing, platform/company options.

**Workspace cards are not exported reusable components.** They are local JSX with `.workspace-option` global CSS.

### `/account`

**Route:** `/account`

**Page:** [src/app/account/page.tsx](src/app/account/page.tsx)

**Layout:** root layout

**Child components:** `Brand`, `Button`, `Loading`, `Notice`, `PageHeading`, `useConfirmation`

**Shared components:** `Brand`, `Button`, `Loading`, `Notice`, `PageHeading`, `Dialog` through `useConfirmation`

**Unique implementation:** account summary and logout-all behavior.

### `/workspace`

**Route:** `/workspace`

**Page:** [src/app/workspace/[[...section]]/page.tsx](src/app/workspace/[[...section]]/page.tsx)

**Layout:** root layout + portal shell rendered internally by `Portal`

**Child component:** `Portal mode="company" section="overview"` or catch-all section

**Shared components inside `Portal`:** `Brand`, `Button`, `Field`, `Notice`, `Loading`, `PageHeading`, `EmptyState`, `Dialog`, `SelectField`, local `DataTable`, `RecordSummary`, `ActionMenu`, `ActionModal`

**Unique implementation:** company section configuration and business behavior.

### `/workspace/[section]`

**Route:** `/workspace/[section]`

**Page:** same catch-all workspace page

**Layout:** root layout + `Portal` company portal shell

**Child component:** `Portal`

**Sections:** overview, products, batches, items, members, invitations, exports, company-policy, product-policy, billing

**Shared versus unique:**

- shared shell/navigation/data presentation: `Portal`
- section-specific API and action definitions: local to `Portal`
- no separate per-section page components exist

### `/platform`

**Route:** `/platform`

**Page:** [src/app/platform/[[...section]]/page.tsx](src/app/platform/[[...section]]/page.tsx)

**Layout:** root layout + portal shell rendered internally by `Portal`

**Child component:** `Portal mode="platform" section="overview"` or catch-all section

**Shared components:** same portal primitives and shell as company workspace

**Unique implementation:** platform section configuration and platform role checks.

### `/platform/[section]`

**Route:** `/platform/[section]`

**Page:** same catch-all platform page

**Layout:** root layout + `Portal` platform portal shell

**Sections:** overview, members, companies, audit-logs, plans, onboard

**Special route:** `/platform/companies/new` renders `Portal mode="platform" section="onboard"`

**Shared versus unique:**

- shared shell/navigation/data presentation: `Portal`
- section-specific API and action definitions: local to `Portal`
- no separate per-section page components exist

## 2. Shared Component Inventory

All components below are in [src/components](src/components) unless noted otherwise. There are no component-local CSS files or CSS modules.

### Layout components

| Component               | File                                                                 | Purpose                                                | Used by                                                                                             | Truly reusable?                                                              | Own CSS? | Global CSS dependency                                                                        |
| ----------------------- | -------------------------------------------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------- |
| Root layout             | [src/app/layout.tsx](src/app/layout.tsx)                             | Document shell and auth provider boundary              | Every route                                                                                         | Yes, framework-level                                                         | No       | Imports `globals.css`                                                                        |
| `AuthProvider`          | [src/components/auth-provider.tsx](src/components/auth-provider.tsx) | Session state, login/logout, CSRF/401 coordination     | Root layout and all `useAuth` consumers                                                             | Yes, but app-domain-specific                                                 | No       | None directly                                                                                |
| `Portal`                | [src/components/portal.tsx](src/components/portal.tsx)               | Company/platform console layout and feature controller | `/workspace`, `/workspace/[section]`, `/platform`, `/platform/[section]`, `/platform/companies/new` | Only as a shared console shell currently; business logic makes reuse partial | No       | Strongly depends on `.portal-*`, `.page-heading`, `.notice`, table, form, and dialog classes |
| Public marketing layout | [src/app/page.tsx](src/app/page.tsx)                                 | Marketing header, content sections, footer             | `/` only                                                                                            | No, page-specific                                                            | No       | `.marketing-*`, `.hero-*`, `.section`, `.feature-*`, `.trust-*`, `.ticker`, `.closing-*`     |
| Auth page layout        | repeated in auth pages and `AuthFlow`                                | Auth header/card/footer structure                      | Login, registration, reset, verification, invitation routes                                         | Partially; repeated JSX is not abstracted                                    | No       | `.auth-*`, `.public-header`, `.auth-card`                                                    |

### Navigation components

| Component            | File                                                           | Purpose                                     | Used by                                                                          | Truly reusable?                       | Own CSS? | Global CSS dependency                                                          |
| -------------------- | -------------------------------------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------- | -------- | ------------------------------------------------------------------------------ |
| `Brand`              | [src/components/primitives.tsx](src/components/primitives.tsx) | Origin identity and home link               | Marketing, login, registration, auth, verification, account, workspace, platform | Yes                                   | No       | `.brand`, `.brand-mark`, `.brand-period`                                       |
| Portal sidebar       | local JSX in `Portal`                                          | Workspace navigation and workspace switcher | Company/platform portals                                                         | Technically reusable but not isolated | No       | `.portal-sidebar`, `.portal-nav`, `.sidebar-*`, `.company-select`, `.mobile-*` |
| Portal topbar        | local JSX in `Portal`                                          | Breadcrumb, mobile menu, account link       | Company/platform portals                                                         | Technically reusable but not isolated | No       | `.portal-topbar`, `.breadcrumbs`, `.topbar-*`, `.menu-toggle`                  |
| Mobile menu controls | local JSX in `Portal`                                          | Open/close/scrim behavior                   | Company/platform portals                                                         | No separate reusable component        | No       | `.menu-toggle`, `.mobile-close`, `.mobile-scrim`, `.sidebar-open`              |
| Marketing navigation | direct JSX in `HomePage`                                       | Anchor and route links                      | `/` only                                                                         | No                                    | No       | `.marketing-header`                                                            |

### Buttons

| Component               | File                                                           | Purpose                            | Used by                                                       | Truly reusable?       | Own CSS? | Global CSS dependency                                               |
| ----------------------- | -------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------- | --------------------- | -------- | ------------------------------------------------------------------- |
| `Button`                | [src/components/primitives.tsx](src/components/primitives.tsx) | Variants and native button props   | Login, registration, auth flow, account, verification, portal | Yes                   | No       | `.button`, `.button-*`                                              |
| `ActionButton`          | [src/components/portal.tsx](src/components/portal.tsx)         | Contextual portal action           | Selected portal records                                       | Limited feature reuse | No       | `.button`, `.button-danger`, `.button-secondary`, `.record-actions` |
| Raw action/menu buttons | `Portal`, `VerifyEntry`, account/workspace pages               | Native controls for specific flows | Individual pages and portal                                   | Mostly no             | No       | multiple global button/link/button-related classes                  |

### Inputs

| Component                     | File                                                               | Purpose                             | Used by                                                                     | Truly reusable?   | Own CSS? | Global CSS dependency       |
| ----------------------------- | ------------------------------------------------------------------ | ----------------------------------- | --------------------------------------------------------------------------- | ----------------- | -------- | --------------------------- |
| `Field`                       | [src/components/primitives.tsx](src/components/primitives.tsx)     | Labelled text input with error/hint | Login, registration, auth flow, verification, portal context/action dialogs | Yes               | No       | `.field`, `.field-error`    |
| Raw verification token input  | [src/components/verify-entry.tsx](src/components/verify-entry.tsx) | Public token entry                  | `/verify`                                                                   | No, page-specific | No       | `.field`, `.button-primary` |
| Raw textarea in `ActionModal` | [src/components/portal.tsx](src/components/portal.tsx)             | JSON request body entry             | Policy and plan actions                                                     | Feature-specific  | No       | `.field`, `.field-error`    |

### Selects

| Component        | File                                                           | Purpose                 | Used by                                                                   | Truly reusable?                                  | Own CSS? | Global CSS dependency                        |
| ---------------- | -------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------- | ------------------------------------------------ | -------- | -------------------------------------------- |
| `SelectField`    | [src/components/primitives.tsx](src/components/primitives.tsx) | Labelled select wrapper | Auth `RoleSelect`, portal action dialogs, company switcher-adjacent usage | Yes                                              | No       | `.field`, `.field select`, `.company-select` |
| `RoleSelect`     | [src/components/auth-flow.tsx](src/components/auth-flow.tsx)   | Role option wrapper     | Exported but no current external usage found                              | Potentially reusable; current call count is zero | No       | `SelectField` plus `.field`                  |
| Company switcher | local JSX in `Portal`                                          | Switch active company   | Company portal only                                                       | No                                               | No       | `.company-select`                            |

### Dropdowns

There is no dedicated dropdown component or third-party dropdown library.

- native `select` elements serve as dropdown controls;
- `ActionMenu` is a button/list-style action menu but is not a generic dropdown;
- workspace switcher is a native select.

### Modals

| Component         | File                                                           | Purpose                                  | Used by                            | Truly reusable?               | Own CSS? | Global CSS dependency                                              |
| ----------------- | -------------------------------------------------------------- | ---------------------------------------- | ---------------------------------- | ----------------------------- | -------- | ------------------------------------------------------------------ |
| `Dialog`          | [src/components/primitives.tsx](src/components/primitives.tsx) | Confirmation modal with focus trap       | `useConfirmation`; account         | Yes for confirmation patterns | No       | `.dialog-backdrop`, `.dialog`, `.dialog-close`, `.dialog-actions`  |
| `useModalFocus`   | [src/components/primitives.tsx](src/components/primitives.tsx) | Focus management and Escape/Tab behavior | `Dialog`, `ActionModal`            | Yes                           | No       | no direct CSS; global dialog CSS supplies structure                |
| `useConfirmation` | [src/components/primitives.tsx](src/components/primitives.tsx) | Manage pending confirmation action       | Account, portal confirmation flows | Yes for callbacks             | No       | `Dialog` CSS                                                       |
| `ActionModal`     | [src/components/portal.tsx](src/components/portal.tsx)         | Portal action form modal                 | Portal mutations                   | Limited feature reuse         | No       | `.dialog-*`, `.action-dialog`, `.action-form`, `.notice`, `.field` |

### Cards

| Component               | File                                                   | Purpose                                    | Used by                         | Truly reusable?                             | Own CSS? | Global CSS dependency                                                             |
| ----------------------- | ------------------------------------------------------ | ------------------------------------------ | ------------------------------- | ------------------------------------------- | -------- | --------------------------------------------------------------------------------- |
| Marketing/product cards | direct JSX in `HomePage`                               | Marketing illustration and feature content | `/`                             | No                                          | No       | `.product-card`, `.floating-check`, `.step-card`, `.feature-card`, `.trust-panel` |
| `OverviewCards`         | [src/components/portal.tsx](src/components/portal.tsx) | Dynamic portal summary cards               | Company/platform overview       | Feature-specific but reusable within portal | No       | `.overview-cards`, `.overview-card`, `.overview-hint`                             |
| Account/workspace cards | direct JSX                                             | Account summary and workspace options      | `/account`, `/choose-workspace` | No separate reusable component              | No       | `.account-card`, `.profile-*`, `.workspace-option`                                |

### Tables

| Component       | File                                                   | Purpose                          | Used by                                | Truly reusable?                                   | Own CSS? | Global CSS dependency                                          |
| --------------- | ------------------------------------------------------ | -------------------------------- | -------------------------------------- | ------------------------------------------------- | -------- | -------------------------------------------------------------- |
| `DataTable`     | [src/components/portal.tsx](src/components/portal.tsx) | Dynamic generic record table     | Company/platform portal sections       | Potentially reusable after type/API stabilization | No       | `.table-wrap`, `.data-table`, `.table-select`, `.row-selected` |
| `RecordSummary` | [src/components/portal.tsx](src/components/portal.tsx) | Key/value summary for API record | Overview fallback and selected details | Potentially reusable after type stabilization     | No       | `.record-summary`, `.selected-details`                         |

### Badges

There is no dedicated Badge component.

- `.area-pill` is the closest badge equivalent in the portal sidebar;
- `.status-dot`, `.online-indicator`, and platform labels are status indicators;
- these are not reusable components and are defined entirely through global CSS.

### Alerts

| Component           | File                                                                         | Purpose                                   | Used by                             | Truly reusable? | Own CSS? | Global CSS dependency                          |
| ------------------- | ---------------------------------------------------------------------------- | ----------------------------------------- | ----------------------------------- | --------------- | -------- | ---------------------------------------------- |
| `Notice`            | [src/components/primitives.tsx](src/components/primitives.tsx)               | Info, success, warning, and error alerts  | Auth, account, verification, portal | Yes             | No       | `.notice`, `.notice-*`                         |
| Local result panels | [src/components/verification-form.tsx](src/components/verification-form.tsx) | Verification-specific status presentation | `/verify/[publicToken]`             | No              | No       | `.result-panel`, `.result-*`, `.result-symbol` |

### Loaders

| Component | File                                                           | Purpose                 | Used by                             | Truly reusable? | Own CSS? | Global CSS dependency  |
| --------- | -------------------------------------------------------------- | ----------------------- | ----------------------------------- | --------------- | -------- | ---------------------- |
| `Loading` | [src/components/primitives.tsx](src/components/primitives.tsx) | Status text and spinner | Auth, account, verification, portal | Yes             | No       | `.loading`, `.spinner` |

### Empty states

| Component    | File                                                           | Purpose               | Used by | Truly reusable?            | Own CSS? | Global CSS dependency         |
| ------------ | -------------------------------------------------------------- | --------------------- | ------- | -------------------------- | -------- | ----------------------------- |
| `EmptyState` | [src/components/primitives.tsx](src/components/primitives.tsx) | Empty/no-record panel | Portal  | Yes as a generic primitive | No       | `.empty-state`, `.empty-icon` |

### Other reusable UI

| Component        | File                                                           | Purpose                                  | Used by                             | Truly reusable?                     | Own CSS? | Global CSS dependency                          |
| ---------------- | -------------------------------------------------------------- | ---------------------------------------- | ----------------------------------- | ----------------------------------- | -------- | ---------------------------------------------- |
| `PageHeading`    | [src/components/primitives.tsx](src/components/primitives.tsx) | Eyebrow, title, description, action area | Account, chooser, portal            | Yes                                 | No       | `.page-heading`, `.heading-action`, `.eyebrow` |
| `ProfileSummary` | [src/components/auth-flow.tsx](src/components/auth-flow.tsx)   | Formatted user identity summary          | Exported but no current usage found | Potentially reusable                | No       | `.profile-summary`, `.profile-avatar`          |
| `RoleSelect`     | [src/components/auth-flow.tsx](src/components/auth-flow.tsx)   | Select for role values                   | Exported but no current usage found | Potentially reusable                | No       | `SelectField` and `.field`                     |
| `formatValue`    | [src/components/primitives.tsx](src/components/primitives.tsx) | Null/object/scalar formatting            | Portal and portal-overview helpers  | Yes for display-only generic values | No       | none                                           |
| `OverviewCards`  | [src/components/portal.tsx](src/components/portal.tsx)         | Dynamic overview cards                   | Company/platform overview           | Feature-specific                    | No       | `.overview-cards`, `.overview-card`            |

## 3. Component Dependency Map

### High reuse

#### `Brand`

Used across:

- marketing;
- login;
- registration;
- auth support;
- public verification;
- account;
- workspace/platform portal.

Impact: changing markup or class names will affect nearly every public and authenticated route.

Migration caution: high impact, low behavior risk.

#### `Button`

Used across:

- login;
- registration;
- auth support;
- verification;
- account;
- workspace/platform portal.

Impact: all primary and destructive actions inherit variant behavior and global `.button` CSS.

Migration caution: high impact, medium behavior risk.

#### `Field`

Used across:

- login;
- registration;
- auth support;
- public verification;
- portal context and mutations.

Impact: validation presentation and input layout are shared across public and operational flows.

Migration caution: high impact, medium behavior risk.

#### `Notice`

Used across:

- login;
- registration;
- auth support;
- account;
- public verification;
- portal.

Impact: any variant or role change can affect warnings, errors, and success states everywhere.

Migration caution: high impact, low state risk, high accessibility sensitivity.

#### `Loading`

Used across:

- auth;
- account;
- verification;
- portal.

Impact: loading presentation is consistent but tied to a global spinner animation.

Migration caution: medium to high impact.

#### `AuthProvider`

Used as the root provider and by login, account, chooser, and portal consumers.

Impact: changing context shape or unauthorized behavior affects route access and session handling.

Migration caution: should not be styled or migrated until auth behavior is covered by tests.

#### `Portal`

Used across company and platform workspaces and onboarding.

Impact: owns both console layouts and every company/platform section.

Migration caution: largest migration risk in the application.

### Medium reuse

- `PageHeading`: account, chooser, and portal.
- `EmptyState`: portal sections.
- `SelectField`: auth role and portal actions.
- `Dialog`, `useModalFocus`, `useConfirmation`: account and portal confirmations.
- `DataTable`: all portal collection views.
- `RecordSummary`: portal record details and overview fallback.

### Low reuse or page-specific

- `AuthFlow`: 5 auth routes.
- `VerificationForm`: 1 route.
- `VerifyEntry`: 1 route.
- `OverviewCards`: 2 portal modes.
- `ActionModal`: portal only.
- marketing sections: 1 page.
- workspace/account cards: no reusable exported component.

## 4. Migration Priority

### Tier 1: Foundational shared components

Migrate first. These establish compatibility and reduce repeated CSS.

1. Design tokens and global foundations
   - color variables;
   - border, shadow, surface, and text variables;
   - base reset;
   - focus-visible behavior;
   - reduced-motion and reduced-transparency handling.

2. `Button`

3. `Field`

4. `SelectField`

5. `Notice`

6. `Loading`

7. `Brand`

8. `PageHeading`

9. `EmptyState`

10. `formatValue`

Reason: these components touch many routes or establish the visual system used across routes.

### Tier 2: Layout and navigation components

Migrate after foundation primitives are stable.

1. Root layout and auth boundary behavior

2. Portal shell

3. Portal sidebar and mobile navigation

4. Portal topbar and breadcrumbs

5. Auth page header/card/footer structure

6. Public header patterns

7. Marketing header and footer

Reason: layout migration can affect every route but should wait until the primitive styling is stable.

### Tier 3: Feature-specific components

Migrate after layout and navigation foundations.

1. `AuthProvider` behavior only, after test coverage

2. `AuthFlow`

3. `Dialog`, `useModalFocus`, `useConfirmation`

4. `ActionModal`

5. `ActionMenu` and `ActionButton`

6. `VerificationForm`

7. `VerifyEntry`

8. `DataTable`

9. `RecordSummary`

10. `OverviewCards`

Reason: these contain state or business logic and should be migrated without rewriting behavior.

### Tier 4: Page-specific components

Migrate last or keep in component-local Tailwind blocks.

1. Marketing sections and product illustration

2. Workspace/account cards

3. Login page form markup
4. Registration page form markup

5. Account page summary/actions

6. Workspace chooser cards

7. Public verification result panel

Reason: these pages have unique visual structures and fewer accidental cross-page migration impacts.

### Recommended migration sequence

1. Add Tailwind and tokens without removing global CSS.
2. Create Tailwind-backed primitive props while preserving existing class names.
3. Replace primitive CSS class behavior incrementally.
4. Migrate auth/marketing layout pages one at a time.
5. Migrate account and chooser pages.
6. Extract portal shell classes while keeping `Portal` behavior unchanged.
7. Migrate portal table and record components.
8. Migrate verification-specific and marketing-specific visual blocks last.
9. Remove global CSS only after route parity is verified.

## 5. Migration Risk

### High-risk shared primitives

#### `Button`

Reasons:

- used on nearly every route;
- variants control primary, secondary, quiet, danger, and light states;
- native button props are passed through;
- `.button` styles are tightly coupled to global CSS.

Extra caution:

- preserve disabled and active behavior;
- preserve focus-visible rings;
- test all variant combinations;
- avoid changing its existing class API unless both old and new implementations coexist temporarily.

#### `Field`

Reasons:

- shared across auth, verification, and portal forms;
- combines label, input, hint, and error presentation;
- uses `aria-invalid` and field-error styles;
- global CSS also applies directly to native inputs.

Extra caution:

- preserve native input attributes;
- preserve invalid state and hint spacing;
- test password, number, email, and textarea variants;
- do not move validation behavior into Tailwind during visual migration.

#### `Brand`

Reasons:

- used across nearly every route;
- changes can affect marketing, console, auth, and verification headers.

Extra caution:

- preserve home navigation and compact behavior;
- preserve link semantics;
- test both brand variants.

#### `Notice`

Reasons:

- shared alert presentation;
- role behavior differs for errors;
- status roles are important for accessibility.

Extra caution:

- preserve `role="alert"` and `role="status"` behavior;
- preserve variant classes and border colors;
- test long text wrapping.

### High-risk layout/state components

#### `Portal`

Reasons:

- shared by both console areas;
- complex state;
- important role logic;
- API fetching and mutations;
- URL state;
- mobile sidebar;
- tables, dialogs, downloads, and confirmations;
- tightly coupled to many global CSS classes.

Extra caution:

- do not migrate styling and refactor business logic in the same change;
- add parity tests before changing layout markup;
- preserve company/platform theme switching;
- preserve company switcher behavior;
- test every role and section; do not rely only on visual review;
- preserve API reload behavior after mutations;
- do not touch sensitive print-export UI casually.

#### `AuthProvider`

Reasons:

- root-wide state;
- cookie/session assumptions;
- in-memory CSRF token;
- 401 unauthorized handler;
- login/logout and redirect behavior;
- no third-party state library isolates it.

Extra caution:

- migration should be behavior-neutral;
- test reloads, session expiry, login, logout, and logout-all;
- verify the CSRF behavior before styling or provider changes.

#### `Dialog` / `useModalFocus` / `useConfirmation`

Reasons:

- shared by account and portal destructive actions;
- focus trap behavior;
- Escape and Tab handling;
- backdrop click behavior;
- portal action confirmations can execute business mutations.

Extra caution:

- preserve focus restoration;
- test keyboard navigation;
- test destructive confirmation cancellation;
- preserve callback timing;
- do not replace behavior when adding Tailwind styling.

### High-risk feature logic

#### `ActionModal`

Reasons:

- accepts dynamic field specifications;
- parses JSON policy/plan bodies;
- handles API field errors;
- performs different mutation payload rules;
- handles sensitive item generation/idempotency keys;
- used inside portal mutations.

Extra caution:

- add payload tests before markup migration;
- preserve date/number/select/text/textarea handling;
- preserve confirmation sequencing;
- preserve idempotency-key behavior for item generation;
- preserve download flow separation.

#### `AuthFlow`

Reasons:

- shared by five account-support routes;
- resets and redirects after success;
- maps API field errors;
- handles public token values and query parameters.

Extra caution:

- preserve exact success copy or define route-level copy carefully;
- test reset, verification, resend, and invitation modes separately;
- preserve delayed redirect behavior.

#### `VerificationForm`

Reasons:

- public verification business presentation;
- status mapping;
- GET and POST API behavior;
- submitted code is cleared and not persisted;
- unknown backend status shapes are intentionally normalized in UI.

Extra caution:

- do not cache or store codes;
- test valid, invalid, warning, and unknown status presentations;
- preserve public accessibility and loading behavior.

### High-risk global CSS dependencies

#### Any component using `.button`, `.field`, or `.notice`

Migration risk because global selectors also apply to native elements and are referenced across unrelated features.

Required approach:

- migrate a primitive to Tailwind plus compatibility classes;
- run snapshot or browser checks;
- remove old class styles only after every consumer is migrated.

#### Any component in `Portal`

It depends on more than 40 global portal classes, including:

- `.portal-layout`;
- `.portal-sidebar`;
- `.portal-nav`;
- `.portal-topbar`;
- `.portal-content`;
- `.context-bar`;
- `.overview-card`;
- `.data-table`;
- `.selected-record`;
- `.dialog`;
- `.action-dialog`.

Required approach: migrate the portal shell and one section at a time, while preserving route and API behavior.

### Third-party dependencies

No third-party UI, form, modal, table, dropdown, icon, or styling libraries are used. Migration risk is therefore lower for library compatibility and higher for custom behavior implemented inside React and global CSS.

## 6. Tailwind Coexistence Strategy

### Safe coexistence approach

1. Add Tailwind after Next.js already works.
2. Keep global CSS as the compatibility layer for unmigrated components.
3. Add Tailwind classes alongside existing classes in a first pass.
4. Resolve visual precedence by making migrated primitives own the final style state.
5. Remove old global selectors only after all known consumers have migrated.

### Suggested primitive migration pattern

- preserve exported component names and props;
- add Tailwind utility classes to the existing markup;
- remove or reduce CSS rules per primitive instead of deleting broad global selectors;
- keep a compatibility variant only if external consumers rely on old class names;
- migrate behavior separately from class changes.

### Suggested migration order by route

1. `/login`
2. `/register-company`
3. `/forgot-password`
4. `/reset-password`
5. `/verify-email`
6. `/resend-verification`
7. `/invitations/accept`
8. `/verify`
9. `/verify/[publicToken]`
10. `/choose-workspace`
11. `/account`
12. `/`
13. `/workspace` and `/platform` shell
14. portal feature sections

This order starts with routes that rely heavily on primitives and avoids opening the portal until its foundation and navigation behavior are stable.

## 7. Final Migration Map

| Priority | Components or area                    |       Reuse impact | Main risk                               |
| -------- | ------------------------------------- | -----------------: | --------------------------------------- |
| 1        | Tokens, reset, focus, base styles     | Highest foundation | Broad visual regressions                |
| 2        | `Button`, `Field`, `SelectField`      |          Very high | Form and state behavior                 |
| 3        | `Notice`, `Loading`, `Brand`          |          Very high | Accessibility and cross-route layout    |
| 4        | `PageHeading`, `EmptyState`           |        Medium/high | Page hierarchy and empty states         |
| 5        | Auth layout and `AuthFlow`            |               High | Routing and recovery flows              |
| 6        | Account, chooser, verification routes |             Medium | Page-specific state and navigation      |
| 7        | Portal shell and navigation           |          Very high | Roles, mobile menu, context state       |
| 8        | `Dialog` and portal action system     |               High | Focus, callbacks, mutations             |
| 9        | `DataTable`, `RecordSummary`, cards   |             Medium | Dynamic API data                        |
| 10       | Marketing page and illustration       |                Low | Large visual surface, low code coupling |

## 8. Findings Summary

- The strongest reuse cluster is `primitives.tsx`: `Brand`, `Button`, `Field`, `SelectField`, `Notice`, `Loading`, `PageHeading`, `EmptyState`, and dialog hooks.
- The highest migration impact is `Button`, `Field`, `Notice`, `Brand`, and `Portal`.
- The highest business-logic risk is `Portal`, `AuthProvider`, `ActionModal`, `AuthFlow`, and `VerificationForm`.
- The styling system is not component-scoped: nearly every shared primitive depends on global CSS.
- The smallest migration units should be primitives; the largest migration units should be route pages and portal sections.
- Tailwind should coexist with global CSS first. Removing global CSS too early will increase the chance of accidental cross-route regressions.
