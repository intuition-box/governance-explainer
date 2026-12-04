# Intuition.box decentralized governance — explainer

A step-by-step web explainer of liquid voting scoped by domains on the Intuition graph, built around
the Mission 10 proof of concept (live at https://liquid-voting.dao.intuition.box/), and of the
Intuition.box governance experiment starting in December.

Live: https://explainer.dao.intuition.box

## Run locally

```sh
bun install
bun dev        # http://localhost:3210
```

## Build

```sh
bun run build  # static site in dist/
```

## Deploy (Coolify)

Bun is not available in Coolify's default build environment, so the repo ships a `Dockerfile`: it
builds the site in `oven/bun:1.3`, then serves `dist/` with `nginx:1.27-alpine` (config in
`nginx.conf`). No environment variables needed.

- Build pack: **Dockerfile** (Dockerfile location `/Dockerfile`)
- Exposed port: `80`
- Domain: `https://explainer.dao.intuition.box`

To try the image locally:

```sh
docker build -t governance-explainer . && docker run --rm -p 8080:80 governance-explainer
```

## Where things live

- `src/data/tx.ts`: every on-chain fact used on the page (Intuition testnet tx `0x270f…86f9`)
- `src/components/`: one component per section, in page order in `src/App.tsx`
- `src/components/FlowScene.tsx`: the shared animated scene behind "What DAOs use today" and "Liquid voting"
- `src/data/links.ts`: outside links (this site, the Mission 10 app, the demo video)
- `src/components/VideoBanner.tsx`: the closable card pointing to the recorded demo
- `public/og.png`: link preview image (1200×630), referenced from the meta tags in `index.html`
- `src/components/Close.tsx`: December, step 1, step 2 and the call to action (`CTA_URL`)
- `plan-liquid-voting-explainer.md`: story order, verified facts and design notes
