# mackit

> homebrew installer for mac — pick apps, copy one command, paste in terminal.

**mackit** turns a curated grid of Mac apps into a single `brew install` command. No signup, no tracking — selections live in your browser and are shareable via URL hash.

## how it works

1. **pick apps** — browse a grid of Mac apps across 8 categories. presets cover common setups (new mac, dev, frontend, designer).
2. **copy command** — mackit assembles one `brew` command with casks and formulae merged and deduped.
3. **paste in terminal** — open terminal, paste, hit return. brew handles the rest.

## features

- 8 categories: browsers, development, terminals & shell, productivity, communication, media, design, utilities
- presets for common setups (new mac, dev, designer, etc.)
- share selections via url hash
- persists selections in localStorage
- keyboard shortcut `/` to focus search, `Esc` to clear
- 6 languages: English, Tiếng Việt, 中文, 日本語, 한국어, Español
- community contribution page for submitting new apps and feedback
- no backend, fully static

## stack

- **Next.js 16** + **React 19** + **TypeScript 5**
- **Tailwind CSS 4** + **Shadcn UI**
- **IBM Plex Mono** font
- pnpm for package management

## getting started

### prerequisites

- Node.js 20.18.0+ or Bun 1.3.5+
- [Homebrew](https://brew.sh) (to actually run the generated commands)

### install & run

```bash
git clone https://github.com/ch1nhcp/mackit-v2.git
cd mackit-v2
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### build for production

```bash
pnpm build
pnpm start
```

### docker

```bash
# node
docker build . -t mackit
# bun
docker build . -t mackit -f Dockerfile.bun

docker run -p 3000:3000 mackit
```

## contributing

Missing an app? Submit it via the `/contribute` page or open a PR directly.

Apps are defined in [`src/components/mackit/data.ts`](src/components/mackit/data.ts) — add an entry to `APPS` with `id`, `name`, `cat`, `type` (`cask` or `formula`), `brew` (the cask/formula name), and `desc`.

## license

MIT
