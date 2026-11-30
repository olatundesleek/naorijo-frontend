# Frontend Codebase Onboarding and Architecture Audit

**Audit date:** 2026-11-23

**Scope:** Inspected the application source, route structure, package configuration, shared components, API/auth modules, styling, tests, README, environment template, and TypeScript configuration. The backend implementation and running API contract were not present in the workspace.

**Evidence convention:** Statements marked “Verified” are directly supported by source. Statements marked “Assumption” describe behavior that could not be confirmed because the backend implementation or API schema was unavailable. Recommendations are architectural proposals, not claims about current behavior.

## 1. Project Overview

### Primary purpose

The application appears to be a product-authentication and traceability platform named **Origin**.

The visible product copy says the platform helps companies:

- organize products and batches;
- generate verification items for batches;
- prepare secure print exports;
- manage company teams and roles;
- define verification policies;
- give customers a public verification result.

The public verification workflow is separate from the authenticated company and platform workspaces.

### Major features

Verified feature areas include:

1. **Marketing:** public product overview and feature explanation.
2. **Company registration:** public submission of a company name without user creation.
3. **Authentication:** login, logout, logout-all, email verification, password reset, and invitation acceptance.
4. **Workspace selection:** choose among company and platform workspaces.
5. **Company operations:** overview, products, batches, items, members, invitations, exports, policies, and billing.
6. **Platform administration:** platform members, companies, audit logs, plans, subscriptions, and onboarding.
7. **Public verification:** public token entry and code submission.
8. **Account summary:** current user details and all-session logout.

### Application shape

The frontend is a single Next.js application with a root auth provider and a shared portal controller. Public, auth, account, verification, company, and platform experiences use the same global stylesheet and local component primitives.

The frontend is primarily client-rendered for authenticated interactions and public verification. Next.js route files are thin wrappers, while most behavior is implemented in shared components.

## 2. Technology Stack

| Area              | Technology                              | Verified usage                                                       |
| ----------------- | --------------------------------------- | -------------------------------------------------------------------- |
| Framework         | Next.js 16.4.6                          | App Router pages, layouts, dynamic and catch-all routes              |
| UI runtime        | React 19.0.0                            | Hooks, context, controlled forms, modal behavior                     |
| Language          | TypeScript 5.8.2                        | Strict compilation; JSX source under `src`                           |
| Routing           | Next.js App Router                      | Route segments and `params`/`searchParams` promises                  |
| Styling           | Global vanilla CSS                      | [src/app/globals.css](src/app/globals.css)                           |
| UI library        | Local primitives                        | No third-party component library                                     |
| Icons             | Unicode/text symbols                    | No icon package is installed                                         |
| Forms             | Native HTML and controlled React state  | No React Hook Form or equivalent                                     |
| Validation        | HTML attributes plus API errors         | Required fields and basic field types; backend errors mapped locally |
| State management  | React context and hooks                 | Auth context; no external store                                      |
| API communication | Browser `fetch`                         | Custom wrapper in [src/lib/api.ts](src/lib/api.ts)                   |
| Authentication    | Cookie session and in-memory CSRF token | `/auth/me`, login, logout, and unauthorized handling                 |
| Authorization     | Membership and role maps                | Company/platform navigation and action visibility                    |
| Testing           | Vitest 5.1.0                            | API, auth normalization, permissions, and payload tests              |
| Build and lint    | Next.js, ESLint 9, TypeScript           | Scripts in [package.json](package.json)                              |

### Major dependencies

**Next.js:** Used for routing, metadata, layouts, static route pages, and catch-all routes.

**React:** Used for local state, context, effects, memoization, forms, and interactive dialogs.

**TypeScript:** Enabled in strict mode. The path alias `@/*` maps to `src/*`.

**Vitest:** Runs focused unit tests in the Node environment.

**ESLint:** Uses Next.js Core Web Vitals and Next.js TypeScript configurations.

Verified: the package does not include Tailwind, Radix, MUI, shadcn, React Hook Form, Zod, Axios, Redux, Zustand, TanStack Query, or an icon package.

## 3. Application Structure

```text
src/
  app/
    layout.tsx
    globals.css
    page.tsx
    account/
    choose-workspace/
    forgot-password/
    invitations/accept/
    login/
    platform/
      [[...section]]/
      companies/new/
    register-company/
    resend-verification/
    reset-password/
    verify/
      [publicToken]/
    verify-email/
    workspace/
      [[...section]]/
  components/
    auth-provider.tsx
    auth-flow.tsx
    portal.tsx
    primitives.tsx
    verification-form.tsx
    verify-entry.tsx
  lib/
    api.ts
    api.test.ts
    auth.ts
    auth.test.ts
    company-registration.ts
    payloads.ts
    permissions.ts
    permissions.test.ts
```

### Directory responsibilities

**`src/app`** contains App Router layouts and route components. It is mainly a routing shell; most route behavior is delegated to components.

**`src/components`** contains reusable primitives and larger feature controllers:

- auth session provider;
- common auth flows;
- company/platform portal;
- verification UI;
- primitive UI controls.

**`src/lib`** contains shared infrastructure and tests:

- API client and error handling;
- login-response normalization;
- role and permission rules;
- payload builders;
- company registration payload behavior.

**`src/app/globals.css`** is the single source of all application styling.

### Missing organizational surfaces

Verified, the source currently has no dedicated:

- hooks directory;
- contexts directory;
- services directory;
- API endpoint module directory;
- feature directories;
- type-definition directory;
- asset directory;
- CSS module directory;
- route middleware file;
- custom not-found page;
- dedicated layout files under feature routes.

The organization is mixed: routing is App Router-based, while components and utilities are mostly layer-based. The portal is feature-heavy despite being physically under `components`.

## 4. Routing and Page Inventory

### Route table

| Route                        | Page/Component                                                               | Purpose                                     | Layout                      | Access/Role                   | Status      |
| ---------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------- | --------------------------- | ----------------------------- | ----------- |
| `/`                          | [src/app/page.tsx](src/app/page.tsx)                                         | Marketing and product-verification overview | Root layout                 | Public                        | Implemented |
| `/login`                     | [src/app/login/page.tsx](src/app/login/page.tsx)                             | Sign in and route by memberships            | Root layout                 | Public                        | Implemented |
| `/register-company`          | [src/app/register-company/page.tsx](src/app/register-company/page.tsx)       | Submit company-only registration            | Root layout                 | Public                        | Implemented |
| `/forgot-password`           | `AuthFlow` via route page                                                    | Request password reset                      | Root layout                 | Public                        | Implemented |
| `/reset-password?token=`     | `AuthFlow` via route page                                                    | Set a new password                          | Root layout                 | Public                        | Implemented |
| `/verify-email`              | `AuthFlow` via route page                                                    | Verify account email                        | Root layout                 | Public                        | Implemented |
| `/resend-verification`       | `AuthFlow` via route page                                                    | Resend verification instructions            | Root layout                 | Public                        | Implemented |
| `/invitations/accept?token=` | `AuthFlow` via route page                                                    | Accept an invitation                        | Root layout                 | Public                        | Implemented |
| `/verify`                    | [src/components/verify-entry.tsx](src/components/verify-entry.tsx)           | Enter a public verification token           | Root layout                 | Public                        | Implemented |
| `/verify/[publicToken]`      | [src/components/verification-form.tsx](src/components/verification-form.tsx) | Load and submit public verification         | Root layout                 | Public                        | Implemented |
| `/choose-workspace`          | [src/app/choose-workspace/page.tsx](src/app/choose-workspace/page.tsx)       | Choose company or platform workspace        | Root layout                 | Authenticated                 | Implemented |
| `/account`                   | [src/app/account/page.tsx](src/app/account/page.tsx)                         | Account summary and logout-all              | Root layout                 | Authenticated                 | Implemented |
| `/workspace`                 | Catch-all page wrapping `Portal`                                             | Company overview                            | Root layout + portal layout | Active company membership     | Implemented |
| `/workspace/[section]`       | Catch-all page wrapping `Portal`                                             | Company feature sections                    | Root layout + portal layout | Company role-gated            | Implemented |
| `/platform`                  | Catch-all page wrapping `Portal`                                             | Platform overview                           | Root layout + portal layout | Active platform membership    | Implemented |
| `/platform/[section]`        | Catch-all page wrapping `Portal`                                             | Platform feature sections                   | Root layout + portal layout | Platform role-gated           | Implemented |
| `/platform/companies/new`    | Catch-all route conflict resolved to static route; page wraps `Portal`       | Platform-authorized company onboarding      | Root layout + portal layout | Super Admin or Platform Admin | Implemented |

### Company sections

The `/workspace/[section]` catch-all supports:

- `overview`
- `products`
- `batches`
- `items`
- `members`
- `invitations`
- `exports`
- `company-policy`
- `product-policy`
- `billing`

### Platform sections

The `/platform/[section]` catch-all supports:

- `overview`
- `members`
- `companies`
- `audit-logs`
- `plans`
- `onboard`

`/platform/companies/new` is rendered as a dedicated static route and passes `section="onboard"` to `Portal`.

### Nested and dynamic routes

- `/verify/[publicToken]` is dynamic.
- `/workspace/[[...section]]` and `/platform/[[...section]]` are optional catch-all routes.
- Company selection, product selection, batch selection, and pagination are represented in search parameters rather than nested dynamic segments.

### Guard behavior

No Next.js middleware or server component guard was found. `AuthProvider`, `ChooseWorkspacePage`, `AccountPage`, and `Portal` implement client-side redirects and access checks.

Unknown workspace sections do not generally produce a dedicated 404. [src/components/portal.tsx](src/components/portal.tsx) falls back to its overview specification. Unknown URLs outside declared routes rely on Next.js default 404 behavior because no `not-found.tsx` is present.

## 5. Page and Feature Breakdown

### Public marketing

**Pages:** `/`.

**Main components:** `Brand`, marketing markup in the page.

**State:** none significant.

**API calls:** none.

**Dependencies:** links into login, registration, and verification.

### Public company registration

**Pages:** `/register-company`.

**Main components:** `Brand`, `Button`, `Field`, `Notice`.

**Important state:** company name, error, field error, success, busy.

**API call:** `POST /auth/register-company` with only `companyName`.

**Status:** implemented and explicitly does not create a user.

### Authentication and account recovery

**Pages:** login, forgot password, reset password, verify email, resend verification, invitation acceptance.

**Main components:** `AuthFlow`, `AuthProvider`, auth primitives.

**Important state:** form values, field errors, auth user, loading, auth error, busy, success.

**API calls:** login, `/auth/me`, logout, logout-all, verification, password reset, and invitation endpoints.

**Dependencies:** account routing depends on company memberships and platform membership.

### Workspace selection

**Page:** `/choose-workspace`.

**Shared components:** auth provider and primitives.

**Important state:** auth context only.

**API calls:** none directly; memberships are obtained by `/auth/me` or login.

**Dependencies:** company and platform memberships.

### Account management

**Page:** `/account`.

**Main components:** account card, confirmation dialog, auth provider.

**API calls:** logout-all.

**Important state:** logout error and auth user.

### Public verification

**Pages:** `/verify`, `/verify/[publicToken]`.

**Main components:** `VerifyEntry`, `VerificationForm`, primitives.

**Important state:** token, code, result, loading, busy, error.

**API calls:**

- `GET /verify/{publicToken}` to prepare/load verification;
- `POST /verify/{publicToken}` with `{ code }`.

**Dependencies:** public token and backend verification status contract.

### Company workspace

**Sections:** overview, products, batches, items, members, invitations, exports, policies, billing.

**Main component:** `Portal`.

**Important state:** selected company, product/batch context, paging, rows, selected record, detail record, loading, error, notice, mobile navigation, action modal state.

**API calls:** section-dependent GET endpoints and mutations configured in `companySection`.

**Dependencies:** auth memberships, role maps, shared API wrapper, URL context, and print export browser download behavior.

### Platform workspace

**Sections:** overview, members, companies, audit logs, plans, onboarding.

**Main component:** `Portal`.

**Important state:** platform membership/role, selected record, data, pagination, action modal state.

**API calls:** section-dependent `/platform-admin` endpoints and `/auth/register-company`.

**Dependencies:** platform membership, role map, auth provider, shared portal UI.

### Features that appear complete or incomplete

Verified complete in UI surface:

- public verification;
- auth support;
- company/platform navigation;
- section-specific action menus;
- loading, empty, notice, table, and dialog states.

Evidence-supported placeholder or limited areas:

- `OverviewCards` manufactures only generic cards when API records do not provide metrics.
- Platform overview explicitly notes that no separate metrics endpoint is available.
- Policy and plan forms submit raw JSON objects because a dedicated API schema was not available locally.
- `OnboardGuide` is informational guidance around platform onboarding rather than a separate onboarding feature.
- The company-specific `account` section is not a real portal section; account data is shown in `/account`.

## 6. Component Architecture

### Composition model

Route components primarily compose one or more feature components:

- marketing page: direct JSX;
- auth routes: `AuthFlow`;
- verification routes: `VerifyEntry` or `VerificationForm`;
- account/workspace choice: direct JSX plus primitives and auth context;
- workspace/platform routes: server route wrapper plus client `Portal`.

### Reusable components

[src/components/primitives.tsx](src/components/primitives.tsx) provides:

- `Brand`;
- `Button`;
- `Field`;
- `SelectField`;
- `Notice`;
- `Loading`;
- `Dialog`;
- `useModalFocus`;
- `useConfirmation`;
- `PageHeading`;
- `EmptyState`;
- `formatValue`.

### Shared components

- `Brand`, `Button`, `Field`, `Notice`, and `Loading` are shared across auth, verification, account, marketing, and portal screens.
- `AuthFlow` is shared by five auth-support routes.
- `Portal` is shared by company and platform catch-all routes.
- `useModalFocus` and `useConfirmation` support dialogs and confirmation flows.

### Duplication

Observed duplication is moderate:

- auth headers and footers repeat across route implementations;
- account/workspace loading shells repeat;
- field and notice markup is abstracted but some specialized field markup remains local;
- tables and record summaries are local portal helpers rather than separate primitives.

### Large or tightly coupled components

**`Portal`** is the largest maintainability concern. It combines:

- company and platform section definitions;
- route-section selection;
- membership resolution;
- role checks;
- endpoint construction;
- GET data loading;
- collection normalization;
- record selection;
- mutations;
- confirmation dialogs;
- JSON parsing;
- downloads;
- sidebar/topbar rendering;
- mobile navigation;
- table rendering;
- overview rendering;
- empty/loading/error states.

This is maintainability concern because changes to one business area can affect a shared controller. It is not a concern solely because the file is long.

**`AuthProvider`** couples session state, login/logout behavior, API calls, and browser redirects, but this is an appropriate feature boundary for a small application.

**`AuthFlow`** is reusable and deliberately combines a small set of account-support flows. It is not duplicated across routes.

### Component conventions

- named exports for reusable components;
- default exports for route pages;
- PascalCase component names;
- camelCase helper names;
- prop-based primitives;
- CSS class-name composition for variants;
- native HTML controls wrapped in label components.

## 7. Backend and API Integration

### Base URL

The API base defaults to `/api/v1`.

Configuration is read from:

```text
NEXT_PUBLIC_API_BASE_URL
```

The public environment template defines:

```text
NEXT_PUBLIC_API_BASE_URL=/api/v1
```

When the environment variable is set, a trailing slash is removed. The value is not logged or exposed beyond the Next.js public environment variable mechanism.

### API client

[src/lib/api.ts](src/lib/api.ts) provides:

- `apiRequest<T>`;
- `apiDownload`;
- `ApiError`;
- `errorMessage`;
- `unwrapData`;
- `collectionFrom`;
- CSRF token helpers;
- unauthorized handler helpers.

Every request:

- uses `fetch`;
- sets `credentials: "include"`;
- sets `cache: "no-store"`;
- adds JSON content type for request bodies when absent;
- adds the CSRF header for mutations;
- parses text/JSON response bodies;
- throws `ApiError` on non-success HTTP responses.

### Authentication transport

The app assumes the backend uses a secure server-managed session cookie. JavaScript does not read the cookie.

The app:

- stores the CSRF token in module memory;
- adds it to `POST`, `PATCH`, `DELETE`, and other mutation-like methods except GET, HEAD, and OPTIONS;
- calls `/auth/me` during provider initialization;
- accepts a CSRF token from `/auth/me` when returned;
- redirects protected pages to `/login?expired=1` after a protected 401;
- excludes `/auth/me` itself from unauthorized-handler redirects.

Assumption: the session cookie and CSRF mechanism match the backend contract. The README states that the session cookie must use appropriate `HttpOnly`, `Secure`, and `SameSite` attributes for its deployment model.

### Request and response handling

`ApiError` carries:

- HTTP status;
- normalized message;
- backend code;
- field errors.

Field errors are collected from `details` or `errors`.

`unwrapData` accepts either a direct value or a `{ data: T }` envelope.

`collectionFrom` accepts:

- an array;
- an object containing the first array-valued property;
- a single record, which is normalized into a one-element array.

These functions are used for flexible API collection rendering, but they conceal the backend shape in TypeScript.

### Loading and error states

Loading states are shown with `Loading` in portal, auth, and verification surfaces.

Errors are generally rendered using `Notice kind="error"` or `Notice kind="warning"`.

Field errors are passed into `Field`, `SelectField`, or textarea labels where available.

Mutations display busy text, disable controls, and reload the relevant endpoint after success.

### Downloads

`apiDownload` sends an authenticated blob request and extracts a filename from `Content-Disposition`.

The portal creates an object URL and triggers a browser download. Print exports are modeled as sensitive, contextual actions.

### API patterns to preserve

- credentialed wrapper calls;
- in-memory CSRF handling;
- `unwrapData` and `collectionFrom` compatibility;
- normalized `ApiError` behavior;
- field-level API error rendering;
- reload after successful mutation;
- active-401 unauthorized handling;
- one-time download handling.

## 8. State Management

### Local component state

Examples include:

- login and registration form values;
- password-reset and invitation fields;
- verification codes and results;
- portal selected company, records, and context;
- mobile navigation;
- action modal values;
- loading and notice state.

### Global state

The only explicit global state is `AuthContext` from [src/components/auth-provider.tsx](src/components/auth-provider.tsx).

It contains:

- current user;
- loading;
- auth error;
- refresh function;
- login function;
- logout functions.

### Server state

Server state is fetched with `fetch` in the auth provider and feature components. There is no React Query, SWR, cache invalidation framework, or deduplicating request layer.

The portal owns server collection state and manually reloads after mutations.

### Context

Auth context is appropriate and small enough for a focused provider. It is not used for unrelated application state.

### URL state

URL state includes:

- login expired query parameter;
- reset password token;
- invitation token;
- workspace section;
- public verification token;
- company, product, batch, and page query parameters.

### Form state

Form state is local and controlled. API field errors are returned and mapped back to form fields.

No reusable form library or cross-form state model exists.

## 9. CSS and Styling Architecture

### Files

There is exactly one stylesheet:

- [src/app/globals.css](src/app/globals.css)

It is imported by [src/app/layout.tsx](src/app/layout.tsx). There are no CSS modules or scoped styles.

### Scope

All class names are global. Styling is organized only by comment and section order, not by CSS modules or files.

### Inline styles

No React inline `style` objects were found. Styling is entirely class-based.

### Foundations

The stylesheet begins with foundational variables and resets:

- base font and text color;
- paper/background color;
- box-sizing;
- anchor behavior;
- form font inheritance;
- focus-visible rings;
- text selection;
- reduced-motion behavior;
- increased-contrast behavior.

### Shared primitives

Shared global primitives include:

- `.brand` and `.brand-mark`;
- `.eyebrow`;
- `.button` variants;
- `.text-link`;
- `.field`;
- `.notice`;
- `.loading` and `.spinner`;
- `.page-heading`;
- `.empty-state`.

These styles belong in a stable design foundation.

### Marketing styles

The marketing area has highly specific page styles:

- `.marketing`;
- `.marketing-header`;
- `.hero`, `.hero-copy`, `.hero-art`;
- product illustration classes;
- `.ticker`;
- feature and trust sections;
- closing CTA and footer.

These belong to the marketing page or a marketing feature component.

### Auth and public styles

Auth-specific styles include:

- `.auth-page`, `.auth-header`, `.auth-card`;
- `.verify-page`, `.verify-card`, `.verify-form`;
- `.chooser-page`, `.chooser-content`, `.workspace-option`;
- `.account-page`, `.account-card`, `.account-actions`.

These are foundational enough to share within auth pages but currently sit beside marketing and portal rules in the global file.

### Portal styles

The console-specific section includes:

- `.portal-layout`;
- `.portal-sidebar`;
- `.portal-nav`;
- `.portal-topbar`;
- `.portal-content`;
- `.context-bar`;
- `.overview-cards`;
- `.table-wrap`;
- `.selected-record`;
- `.dialog-backdrop`.

These belong to the console shell and can remain a focused theme once CSS modules or Tailwind coexistence is introduced.

### CSS variables

Verified root variables:

- `--ink`;
- `--muted`;
- `--line`;
- `--paper`;
- `--surface`;
- `--green`;
- `--green-dark`;
- `--mint`;
- `--lime`;
- `--lavender`;
- `--red`;
- `--shadow`.

Platform portal mode overrides `--green` and `--green-dark` locally in `.portal-platform`.

### Typography

- base font: system sans-serif stack;
- display font references: `"Manrope", sans-serif`;
- no font source or Next.js font configuration was found;
- marketing and console headings use varied rem/clamp values;
- letter spacing is frequently negative for display headings and positive for eyebrows and labels.

### Potential conflicts

- One global namespace can collide across future feature work.
- `.button`, `.field`, `.notice`, and `.dialog` are broad global class names.
- Platform and company themes share one portal shell and mutate color variables.
- Manrope availability depends on a locally or externally available font family.
- The stylesheet combines reset, foundation, public marketing, authentication, and application-console concerns.

## 10. Design System Inventory

### Implicit color system

- ink: `#162a28`;
- muted: `#64716e`;
- borders: `#e3e9e5`;
- paper: `#fbfcf9`;
- surface: `#fff`;
- green: `#165b4c`;
- dark green: `#10483c`;
- mint: `#cce6d6`;
- lime: `#d7ed9f`;
- lavender: `#e7e6f4`;
- error red: `#a53d39`.

Platform mode uses lavender/slate-derived sidebars and navigation while retaining the same structural components.

### Surfaces and borders

- surfaces are mostly white or pale paper;
- borders are pale green-gray;
- card radius is commonly `0.7rem–1.3rem`;
- primary buttons use `0.8rem` radius;
- avatars and status indicators use circular shapes;
- the primary global shadow is `0 16px 50px rgba(27, 51, 45, .08)`.

### Typography scale

- eyebrow: `0.68rem` and uppercase-like spacing;
- metadata: `0.58rem–0.75rem`;
- body: `0.8rem–0.95rem`;
- page headings: approximately `1.8rem–2.45rem`;
- marketing headings: approximately `2.7rem–5.5rem`.

### Controls

- buttons have primary, secondary, quiet, danger, and light variants;
- fields use a label plus input/select/textarea structure;
- errors are red and connected by `aria-invalid`;
- notices have info, success, warning, and error variants;
- loading has spinner and status text;
- dialogs use a backdrop, close control, confirmation actions, and focus trapping;
- empty states are dashed bordered panels.

### Application patterns

- sidebar plus topbar for consoles;
- breadcrumb/topbar context;
- table inside overflow wrapper;
- selected-record action strip;
- overview cards;
- context bars for product/batch selection;
- mobile slide-in sidebar;
- profile avatars and account cards.

A design system exists implicitly through primitives and repeated variables, but it is not packaged or formally documented.

## 11. Responsive Behavior

### Breakpoints

Verified breakpoints:

- `1050px` for console and hero adjustments;
- `760px` for major mobile layout changes;
- `450px` for very narrow content and hero/card changes.

Additional media queries cover:

- reduced motion;
- reduced transparency;
- increased contrast.

### Mobile navigation

At `760px`, the portal sidebar becomes a fixed slide-in drawer.

It uses:

- a menu toggle in the topbar;
- a close button in the drawer;
- a mobile scrim;
- a transform transition.

### Responsive layouts

- marketing hero moves from two columns to one;
- steps move from three cards to a single column on the narrowest viewport;
- feature grid becomes 2 columns at `760px`;
- auth cards retain constrained widths and tighter padding;
- portal overview cards become 2 columns;
- verification forms stack;
- account actions stack;
- context controls stack.

### Desktop-first areas

The marketing product art and the portal table/side-bar structures appear more heavily designed for desktop, though mobile overrides are substantial.

### Supported risk observations

- The portal table is horizontally scrollable but still relies on dynamically discovered columns.
- Long API values can fill table rows and record summaries.
- Marketing feature and step layouts may become visually dense near breakpoint boundaries.
- Dialog max-height is constrained and overflows vertically.
- Some transform-scaled product art remains decorative and can require testing at narrow widths.

No browser-based visual validation was performed during this audit.

## 12. Technical Debt and Risks

### Critical risks

#### 1. CSRF persistence after reload

**Where:** [src/components/auth-provider.tsx](src/components/auth-provider.tsx), [src/lib/api.ts](src/lib/api.ts).

**Issue:** the CSRF token is held only in module memory and is not written to browser storage.

**Why it matters:** a reload restores the session through `/auth/me`, but only if `/auth/me` includes a CSRF token. The README states that the login-only token may not be recoverable otherwise.

**Impact:** authenticated mutation requests may fail after reload even though reads and session checks appear valid.

**Recommended approach:** establish a documented CSRF refresh mechanism or return the appropriate token from `/auth/me`, and test mutations immediately after reload.

### High-priority concerns

#### 2. Portal component does too many jobs

**Where:** [src/components/portal.tsx](src/components/portal.tsx).

**Issue:** section configuration, authorization, API calls, data normalization, record rendering, modals, downloads, navigation, and URL state share one component.

**Why it matters:** changes to one feature can alter behavior in unrelated company or platform features.

**Impact:** slower debugging and higher regression risk.

**Recommended approach:** split section specifications into feature modules and extract generic table, action, context, shell, and dialog components only when reused.

#### 3. Weak API response typing

**Where:** portal and verification components, [src/lib/api.ts](src/lib/api.ts).

**Issue:** most API data is `unknown`, and records are rendered dynamically from object keys.

**Why it matters:** no compile-time contract exists for resource fields or mutations.

**Impact:** backend response changes may only fail at runtime.

**Recommended approach:** define typed response contracts after obtaining an API schema or live contract examples.

#### 4. No route-level server authorization

**Where:** App Router pages and [src/components/portal.tsx](src/components/portal.tsx).

**Issue:** route protection is implemented in client components.

**Why it matters:** direct navigation may briefly render loading states before redirecting.

**Impact:** UI-level access checks can be bypassed independently of backend checks.

**Recommended approach:** add server middleware or route layout guards where the session can be checked server-side. Continue treating backend authorization as the final authority.

### Medium-priority concerns

#### 5. Monolithic CSS

**Where:** [src/app/globals.css](src/app/globals.css).

**Issue:** foundational, marketing, auth, and portal styles share one global namespace.

**Impact:** broad class or variable changes can affect unrelated pages.

**Recommended approach:** establish foundation primitives first, then migrate feature areas into modules or Tailwind in small slices.

#### 6. Manual server-state management

**Where:** auth provider and portal.

**Issue:** loading and refetching logic is handwritten.

**Impact:** stale or overlapping requests are not centrally managed.

**Recommended approach:** introduce a server-state library only if caching, invalidation, deduplication, or optimistic updates become necessary.

#### 7. Debug logging in login

**Where:** [src/app/login/page.tsx](src/app/login/page.tsx).

**Issue:** login logs user and membership objects to the browser console.

**Impact:** unnecessarily exposes account metadata and creates noisy production logs.

**Recommended approach:** remove debug logs or replace them with an environment-gated logger.

#### 8. Limited test surface

**Where:** `src/lib/*.test.ts`.

**Issue:** tests cover API helpers, role functions, payloads, and auth normalization but not page components or browser flows.

**Impact:** routing, redirects, form behavior, downloads, and responsive UI can regress without unit-test detection.

**Recommended approach:** add component tests for critical flows and browser tests for public verification, login, role routing, and portal mutations.

#### 9. No local backend contract

**Where:** repository-wide.

**Issue:** README notes that no dedicated API schema or running backend was present.

**Impact:** policy, plan, and resource field assumptions cannot be verified locally.

**Recommended approach:** commit an OpenAPI schema or generated type definitions and add integration fixtures.

### Low-priority improvements

- Add custom `not-found.tsx` and maybe `loading.tsx` route states.
- Replace repeated glyph icons with a consistent icon package or documented icon component.
- Remove unused account-section fallback text from the portal if it is not a real route.
- Add focus and ARIA checks around all dialogs and mobile navigation.
- Document the global class-name and CSS variable conventions.
- Remove dead or overly broad generic fallbacks once API contracts are known.

## 13. Recommended Frontend Architecture

### Preserve

The following implementations should remain intact while the codebase evolves:

- Next.js App Router;
- root `AuthProvider`;
- cookie credentials model;
- `/api/v1` base URL default;
- `apiRequest`, `apiDownload`, and `ApiError` abstractions;
- `unwrapData` and `collectionFrom` adapters;
- role maps and API-authority policy;
- URL-based company/product/batch context;
- existing global primitives.

### Proposed evolution

```text
src/
  app/
    layout.tsx
    globals.css
    (public)/
    (auth)/
    workspace/
      [[...section]]/
    platform/
      [[...section]]/
      companies/new/
  components/
    primitives/
    feedback/
    dialogs/
  features/
    auth/
      api/
      components/
      types/
    company/
      api/
      components/
      sections.ts
      types/
    platform/
      api/
      components/
      sections.ts
      types/
    verification/
      api/
      components/
      types/
  lib/
    api/
    auth/
    permissions/
```

### Proposed ownership

- route files should only read params/search params and render feature components;
- auth session state should remain centralized in a provider;
- API endpoint and response types should live with the owning feature;
- company and platform section specifications should be separate feature modules;
- generic table and record components should become primitives only after their props are stable;
- policy and plan forms should use typed schemas once backend contracts are available;
- server-state caching should be added as a feature concern, not as a global replacement for every local state variable.

This preserves the existing application and avoids a rewrite. The first extraction should target portal section configuration and API response types, not every component at once.

## 14. Development Conventions

### Naming

Verified conventions:

- component names use PascalCase;
- functions and variables use camelCase;
- route names use Next.js file conventions;
- role values use uppercase snake case;
- CSS classes use lower-kebab or feature-prefixed names;
- shared imports use `@/`.

### Component definitions

- route components are default exported;
- reusable components are named exports;
- primitives accept typed React props;
- client components are explicitly marked where hooks or browser APIs are used.

### API calls

- use `apiRequest<T>` for JSON endpoints;
- use `apiDownload` for blob responses;
- use `unwrapData` and `collectionFrom` for flexible response compatibility;
- use `errorMessage` for user-facing error strings;
- use `ApiError` for status and field error details.

### Error handling

- network and HTTP failures are normalized centrally;
- user-facing errors use notices;
- validation errors are mapped to fields;
- mutations suppress stale notice state and reload data after success.

### Forms

- use controlled state unless a form library is later adopted;
- use native required, type, minLength, and maxLength constraints;
- preserve backend field-error support;
- keep submission busy states in the owning form or action modal.

### Authorization

- role maps determine navigation and UI;
- backend authorization remains the source of truth;
- active company IDs come from memberships;
- company IDs should not be submitted as body tenant selectors.

### CSS

- preserve existing class names during migration;
- keep global foundations in a foundation stylesheet;
- move feature styles next to feature components or CSS modules;
- use Tailwind for new primitives only after a stable coexistence strategy;
- keep existing variable names while migrating them into a documented token set.

## 15. Migration and Improvement Roadmap

### Phase 1: Understand and document the existing application

**Purpose:** create confidence around routes, API behavior, roles, and backend contracts.

**Prerequisites:** running API, API schema or contract examples, test accounts for company/platform roles.

**Risks:** account permissions or response shapes differ from assumptions in source.

**Completion criteria:**

- route matrix is validated against runtime;
- API endpoints and payloads are catalogued;
- role behavior is tested with real memberships;
- public and authenticated flows are documented.

### Phase 2: Establish a stable styling foundation

**Purpose:** separate globally foundational styles from page-specific styles.

**Prerequisites:** visual inventory and primitive inventory.

**Risks:** changing broad selectors can affect every page.

**Completion criteria:**

- root variables are documented;
- button, field, notice, dialog, loading, heading, and empty primitives are stable;
- marketing and console themes are clearly scoped;
- accessibility and breakpoint behavior are defined.

### Phase 3: Introduce Tailwind without breaking functionality

**Purpose:** add utilities incrementally while existing CSS remains operational.

**Prerequisites:** Tailwind design tokens mapped to existing colors and spacing.

**Risks:** reset conflicts, style specificity conflicts, and two styling systems becoming inconsistent.

**Completion criteria:**

- Tailwind is configured against the existing visual language;
- new components use Tailwind consistently;
- no existing feature loses layout or accessibility;
- coexistence rules are documented.

### Phase 4: Identify and create reusable UI primitives

**Purpose:** formalize the controls already implemented globally.

**Prerequisites:** stable primitive props and accessibility behavior.

**Risks:** splitting too early or inventing abstractions for feature-only UI.

**Completion criteria:**

- buttons, fields, selects, notices, dialogs, loading, table shell, and page heading are reusable;
- primitives support the established variant and error patterns;
- old pages can adopt them incrementally.

### Phase 5: Migrate existing pages and components incrementally

**Purpose:** move one feature at a time to the approved architecture.

**Prerequisites:** stable primitives and typed feature contracts.

**Risks:** route and role behavior can regress during extraction.

**Completion criteria:**

- auth, verification, company, and platform flows are migrated separately;
- route files remain thin;
- API and UI behavior are parity-tested;
- no unrelated feature is rewritten at the same time.

### Phase 6: Improve component architecture

**Purpose:** reduce coupling in `Portal` and separate feature policies from generic rendering.

**Prerequisites:** API contracts, role policies, and section ownership are understood.

**Risks:** broad refactors can break endpoint or context behavior.

**Completion criteria:**

- company and platform sections own their configuration;
- generic portal shell does not know business-specific endpoints;
- tables and dialogs are reusable primitives or feature components;
- mutation payload construction is testable outside rendering code.

### Phase 7: Test and validate

**Purpose:** protect authentication, authorization, API integration, and responsive UI.

**Prerequisites:** test API, role fixtures, mock data, browser test environment.

**Risks:** tests depending on live mutable backend state.

**Completion criteria:**

- unit tests cover API normalization and permissions;
- component tests cover forms and dialogs;
- end-to-end tests cover login, role routing, verification, workspace selection, and mutations;
- build, lint, typecheck, and browser smoke tests run consistently;
- critical user flows are validated at desktop and mobile widths.

## Final Ownership Summary

This is a compact but real multi-tenant product-authentication application. It has strong visual implementation and consistent use of primitives, but most feature logic is centralized in `Portal` and API response shapes are only partially typed.

The safest next engineering steps are:

1. establish the real API schema and runtime contract;
2. resolve CSRF behavior after reload;
3. remove debug logging;
4. split the portal’s company and platform feature specifications;
5. document and stabilize styling foundations;
6. add route, role, mutation, and responsive browser tests.

These changes can be made incrementally without rewriting the working application.
