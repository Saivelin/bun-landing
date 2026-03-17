# Landing Template

## Requirements

- [Bun](https://bun.sh/) >= 1.3

## Setup

```bash
bun install
```

## Development

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
bun run build
bun run start
```

## Tests

Unit tests (Bun + Testing Library):

```bash
bun test
```

E2E tests (Playwright):

```bash
bunx playwright install --with-deps
bun run test:e2e
```

## Formatting

```bash
bun run format
bun run format:check
```
