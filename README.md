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

Static site, no server or environment variables needed.

- Build pack: Nixpacks (or Static), with **Is it a static site?** enabled
- Install: `bun install`
- Build: `bun run build`
- Publish directory: `dist`
- Domain: `https://explainer.dao.intuition.box`

## Where things live

- `src/data/tx.ts`: every on-chain fact used on the page (Intuition testnet tx `0x270f…86f9`)
- `src/components/`: one component per section, in page order in `src/App.tsx`
- `src/components/FlowScene.tsx`: the shared animated scene behind "What DAOs use today" and "Liquid voting"
- `src/components/Close.tsx`: December, step 1, step 2 and the call to action (`CTA_URL`)
- `plan-liquid-voting-explainer.md`: story order, verified facts and design notes
