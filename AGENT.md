# CLAUDE.md — Next.js + Solana Project Rules

## Always Do First

- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.
- **Invoke the `solana` skill** before writing any blockchain interaction, wallet code, or on-chain logic, every session, no exceptions.
- **Confirm App Router** is being used (`/app` directory). Never mix Pages Router patterns.

---

## Skills Directory

Skills live in `.claude/skills/`. Claude Code reads them automatically when triggered.

```
.claude/
├── skills/
│   ├── frontend-design/
│   │   └── SKILL.md        ← UI/design rules, typography, color, animation
│   └── solana/
│       └── SKILL.md        ← Wallet adapters, web3.js, Anchor, SPL tokens, NFTs
└── CLAUDE.md               ← This file
```

**When to invoke each skill:**
| Trigger | Skill |
|---------|-------|
| Any UI, component, page, layout, styling | `frontend-design` |
| Wallet connect, send SOL, read balance | `solana` |
| SPL tokens, NFT minting, metadata | `solana` |
| Anchor programs, PDAs, CPI | `solana` |
| devnet/mainnet/localnet config | `solana` |
| Animation, color, typography decisions | `frontend-design` |

---

## Next.js Architecture Rules

### File & Folder Conventions

```
app/                    ← All routes (page.tsx, layout.tsx, loading.tsx, error.tsx)
components/             ← Shared UI components
  ui/                   ← shadcn/ui primitives (do not modify directly)
  wallet/               ← Wallet-related components (WalletButton, WalletStatus)
  solana/               ← Solana-specific UI (TokenBalance, TransactionStatus)
lib/
  solana/               ← Connection setup, program clients, PDA helpers
  utils.ts              ← cn() and shared utilities
types/                  ← TypeScript interfaces
public/                 ← Static assets
.env.local              ← Secrets (never commit)
```

### Server vs Client Components

- **Default to Server Components** — never add `"use client"` unless strictly needed
- Use `"use client"` ONLY for: wallet hooks, browser APIs, `useState`/`useEffect`, event listeners
- **All wallet/Solana hooks are client-only** — any component using `useWallet`, `useConnection`, `useProgram` must be `"use client"`
- Keep client components as leaf nodes — pass data down as props from Server Components
- **Never** put `"use client"` on a layout unless the entire subtree is client-only

### Data Fetching

- Fetch on-chain data in Server Components using direct RPC when no wallet is needed
- Use `fetch()` with Next.js cache for static on-chain data (e.g., token metadata):
  - `fetch(url, { next: { revalidate: 60 } })` — revalidate every 60s
- Client-side wallet-dependent data: fetch in `useEffect` or via SWR/React Query
- Use `React.cache()` to deduplicate RPC calls in a single render

### Routing & Navigation

- `<Link href="">` from `next/link` — never `<a>` for internal links
- `useRouter()` from `next/navigation` (NOT `next/router`)
- `redirect()` in Server Components for server-side redirects

### Metadata & SEO

```ts
export const metadata: Metadata = {
  title: "App Name",
  description: "App description",
  openGraph: { title: "...", description: "...", images: ["..."] },
};
```

Never use `<Head>` tags — always export `metadata` from `page.tsx` or `layout.tsx`.

### Images & Fonts

- Always `<Image>` from `next/image` — never `<img>`
- Always `next/font` in `layout.tsx` — never CSS `@import`
- Provide `width`/`height` or use `fill` with a positioned parent

---

## Solana Integration Rules

### Environment Variables

```env
# .env.local
NEXT_PUBLIC_SOLANA_NETWORK=devnet
NEXT_PUBLIC_RPC_URL=https://api.devnet.solana.com
NEXT_PUBLIC_PROGRAM_ID=YourProgramIdHere
```

- Never hardcode RPC URLs or program IDs in source files
- Never expose private keys to the browser — use wallet adapters for signing
- Use dedicated RPC (Helius, QuickNode) for production

### Wallet Provider Setup

- Wrap the app in `SolanaProviders` in `app/layout.tsx` (or a dedicated `providers.tsx`)
- Always include: `ConnectionProvider` → `WalletProvider` → `WalletModalProvider`
- Import wallet adapter CSS: `@solana/wallet-adapter-react-ui/styles.css`
- Support at minimum: Phantom + Solflare

### Transaction Rules

- Always confirm transactions before updating UI
- Always show Solana Explorer link after transactions (devnet: `?cluster=devnet`)
- Always handle wallet disconnection gracefully
- Always wrap RPC calls in try/catch with user-friendly error messages
- Use `confirmed` commitment for most operations; `finalized` for critical balance checks

### Anchor / Programs

- Store generated IDL in `lib/solana/idl/`
- Create typed program client in `lib/solana/program.ts`
- Derive PDAs in `lib/solana/pda.ts` — one function per PDA type
- Never inline raw `Buffer.from(...)` seeds outside of `pda.ts`

---

## Styling Rules (Tailwind + Next.js)

- Use Tailwind CSS — configured in `tailwind.config.ts`
- Define custom brand tokens in `tailwind.config.ts` under `extend.colors`
- Use CSS variables for brand colors in `globals.css`
- Use `cn()` from `lib/utils.ts` for conditional classNames — never string-concatenate
- **Never** use `transition-all` — specify exact properties
- **Never** use default Tailwind blue/indigo as primary
- shadcn/ui lives in `components/ui/` — extend via composition, never modify directly

---

## TypeScript Rules

- Strict mode always on
- No `any` — use `unknown` + type narrowing if needed
- No `@ts-ignore` without a comment explaining why
- Type all component props — even Server Component props
- Define Solana account types in `types/solana.ts`

---

## Anti-Generic Design Guardrails

_(Applied via `frontend-design` skill — listed here as reminders)_

- **Colors:** Custom brand palette only — derive tints/shades from one brand hue
- **Shadows:** Layered, color-tinted shadows — never flat `shadow-md`
- **Typography:** Display font + body font pair — never same family for both
- **Gradients:** Multiple radial gradients + SVG grain overlay for depth
- **Animations:** `transform` and `opacity` only — spring easing — never `transition-all`
- **Interactive states:** hover + focus-visible + active — no exceptions
- **Depth:** Base → elevated → floating surface system

---

## Screenshot Workflow

- Start dev server: `npm run dev` (runs at `http://localhost:3000`)
- Always screenshot from localhost — never `file:///`
- Screenshot: `node screenshot.mjs http://localhost:3000`
- Do at least 2 comparison rounds against reference
- Check: spacing, font size/weight, colors (exact hex), alignment, border-radius, shadows

---

## Hard Rules

### Next.js

- Never use Pages Router (`/pages`) — App Router only
- Never `<img>` — always `next/image`
- Never `<a>` for internal links — always `next/link`
- Never import from `next/router` — always `next/navigation`
- Never `useEffect` for data that can be fetched server-side

### Solana

- Never expose private keys in client code
- Never use public RPC endpoints in production
- Never skip transaction confirmation before updating UI
- Never hardcode program IDs or RPC URLs

### Design

- Never use default Tailwind blue/indigo as primary
- Never use `transition-all`
- Never use the same font for headings and body
- Never stop after one screenshot pass
