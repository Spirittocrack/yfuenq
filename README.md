> 📈 **free trading signals — daily picks** — [subscribe here](https://194-242-56-10.sslip.io/m/gh)

# TrusTrove

## Tech Stack

- **Web application:** Next.js app in `apps/web`.
- **TypeScript SDK:** `@trusttrove/sdk` in `packages/sdk`, with contract client wrappers.
- **React package:** `@trusttrove/sdk-react` in `packages/sdk-react`, with React hooks and providers.
- **CLI:** `@trusttrove/cli` in `packages/cli`.
- **Examples:** Runnable integrations and SDK usage in `examples/`.
- **Indexer and API:** Go service in `indexer/`.

## Local Setup

Requires Node.js 22+ and pnpm 10+.

Run `docker-compose up` to start the one-command stack.

## Repository layout

- `apps/web` — Next.js web application
- `indexer` — Go Soroban event indexer and HTTP API
- `packages/sdk` — TypeScript SDK
- `packages/sdk-react` — React hooks and providers
- `packages/cli` — command-line tools
- `examples` — integration examples
- `docs` — developer and operational documentation

## User Interaction

- **Notification activity filter:** The notification bell has All / Invoices / Funding / Delivery tabs, each showing its count. Filtering only changes what is displayed; it never marks notifications as read.
- **Funding capacity indicator:** Selecting a listed invoice in the marketplace shows whether the pool can fund it now (Fundable, Capacity limited, Unavailable) based on current pool liquidity and utilization. It refreshes when pool stats are refetched after a funding transaction.
- **Invoice Detail Payment Reference:** On the invoice detail view, buyers can view and copy the invoice ID and a buyer-facing payment reference. Note that off-chain transfers require manual on-chain settlement and do not automatically settle the on-chain invoice.

Root command coverage: `pnpm build` builds the SDK, SDK React, CLI, and web; `pnpm test` runs the Vitest suites for those four packages; `pnpm lint` runs lint for the SDK and web; and `pnpm typecheck` builds the SDK, SDK React, and CLI before checking TypeScript across the workspaces. Run `go build -v .`, `go vet ./...`, and `go test ./...` separately from `indexer`.

---

### 📡 Daily signals

- free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
- [Get the picks →](https://194-242-56-10.sslip.io/m/gh)
