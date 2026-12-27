# ProcureAI

Finds government contracts and other bids, follows them through a pipeline and helps to write the proposals. For companies that sell to the government.

Built with TanStack Start (React) and Tailwind CSS, sign-in and data in Supabase, payments with Stripe. It runs as one Cloudflare Worker.
**State on 2026-12-27:** complete, but offline: `procure.nexudel.com` has no DNS record.

## Run

[Bun](https://bun.sh) is needed. Copy `.env.example` to `.env` and fill in the two Supabase values.

```sh
bun install
bun run dev
```

## Check

```sh
bun run check   # lint, types and tests; GitHub runs the same on every push to main and every pull request
```

## Deploy

A push to `main` builds and deploys by itself (`.github/workflows/deploy.yml`); a pull request gets a preview. "Rollback production" under Actions goes back
to the version before. The keys are secrets of the GitHub repository, never files.

## Where things are

| Folder                        | What                                                    |
| ----------------------------- | ------------------------------------------------------- |
| `src/routes/`                 | one file per page                                       |
| `src/components/`, `src/lib/` | parts of pages; plans, sign-in, formatting              |
| `src/server/billing/`         | Stripe, on the server only                              |
| `tests/`                      | what the plans unlock, and the figures on the dashboard |
| `docs/original-brief.md`      | the instruction it was first built from                 |

The project is connected to [Lovable](https://lovable.dev): see `AGENTS.md` before rewriting history.
