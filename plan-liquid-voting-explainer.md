# plan — liquid voting explainer (Mission 10 demo)

Single-page web explainer for today's Intuition community demo. Vite + React 19 + TypeScript app in
`deGov/mission10` (same stack as `degov-viz`), port 3210. Run `bun dev` from `deGov`; the root
`deGov/package.json` forwards to `mission10` (`bun run dev:viz` still starts degov-viz).

Files: `src/data/tx.ts` (all on-chain facts), `src/components/` Hero, Models, Scope, Walkthrough,
Playground, Why, Future, Close (December + Under the hood), `src/styles.css`.

## Live

- Site: https://explainer.dao.intuition.box (repo intuition-box/governance-explainer, deployed by
  Coolify from the Dockerfile).
- A closable square card at the top links to the recorded demo
  (https://www.youtube.com/watch?v=Ge1Rbc64MXE, this explainer is the first 12 minutes); closing is
  remembered in localStorage.
- Cross-links: hero and walkthrough link to the Mission 10 app
  (https://liquid-voting.dao.intuition.box); the app's masthead and footer link back.
- Link previews: Open Graph + Twitter card tags in index.html, image public/og.png.

## Story (in order)

1. **Hero**: "Intuition.box decentralized governance", built 100% on claims made on the Intuition
   graph. `BoxMark.tsx` animates the real intuition.box logomark: the solid centre shrinks away, the
   Intuition rings (traced, from caveat-enforcers-registry) draw in at the centre, then the six box
   pieces orbit them while the rings counter-rotate. Reduced motion shows the final frame.
2. **Two classic ways** (`Models.tsx`): direct and representative only, then a link down.
2a. **What DAOs use today** (`DaoToday.tsx`): full-screen animated scene on limestone, same layout
   as the liquid one. Vote yourself, or hand full power to one delegate; one delegate at a time; no
   second hop (crossed-out ghost C). No topics here: domains are introduced in the liquid scene.
   Both scenes are configs of the shared `FlowScene.tsx`.
2b. **Liquid voting** (`Liquid.tsx`): full-screen animated scene on ink, four columns (members →
   delegates A/B → their delegate C → ballot). Seven auto-playing steps: vote directly, lend, take
   it back, a delegate delegates, chains, then treasury vs events with different trust. The ballot
   always counts 15. Step bar + play/pause; restarts when scrolled into view.
3. **The missing piece is scope**: proposals carry a topic atom; delegations name a domain; the
   graph decides whether the topic sits inside the domain.
4. **The real transaction, step by step** (tx `0x270f…86f9`): delegation signed, proposal tagged
   "events", gasless UserOp, signature + caveat check, graph walk
   `events —is a sub-domain of→ community` with curator stake, governor counts 100 + 100 = 200 Against.
4b. **Accountable on both ends** (`Accountability.tsx`): the vote leaves two on-chain traces. Trace 1
   is how the delegate used the votes (`VoteCastWithParams`: voter 0x5565, Against, 200). Trace 2 is
   whose votes they were (two weight events, 0x5565→0x5565 100 and 0xa020→0x5565 100, plus
   `RedeemedDelegation` and the call sent from the delegator's account). Contrast with ERC20Votes,
   where the proposal only records the delegate. Links to the tx logs tab.
5. **Try the scope**: interactive tree (real atoms: governance, community, events; others marked as
   examples). Pick a proposal topic and see allowed or refused. Toggles: curator unstakes, new
   sub-domain added.
6. **Why it's smarter**: expertise follows topics, the taxonomy grows without re-signing, the leash
   is a claim, bounded authority.
7. **What it opens**: reputation-weighted governance scoped by skill/domain (illustration only).
8. **December** (`Close.tsx`): intro to the first Intuition.box decentralized governance
   experiment, with links to its two steps.
9. **Step 1 · Liquid democracy**: every member gets one vote; the weekly Intuition.box
   Quest ($250 per quest = per week, 3 winners) is decided by the community through liquid voting,
   winners and split alike.
9b. **Weight that depends on what you know** (`Future.tsx`), moved here so it bridges step 1 and
   step 2: one vote × reputation in the domain.
10. **Step 2 · Liquid meritocracy**: quest participation and the community's vote on the value of
   each outcome, together with other claims (e.g. Atlas skills and trust), weight each member's vote
   per domain. Example bars only.
10b. **End goal** (`Cycle.tsx`): "Your votes become part of your reputation". A virtuous cycle:
   vote or lend → the community values the outcome → reputation in the domain updates → the next
   vote weighs more or less. Illustrative chart: a good voter grows from 1 to 1.85 votes over eight
   weekly quests, a bad actor fades to 0.26. Good voters gain power; bad actors fade away.
11. **Let's shape it together** CTA (ultramarine band). The button shows only once `CTA_URL` in
   `Close.tsx` is set.
(Under the hood section removed.)

Both flow scenes: direct votes are straight lines, lent votes curve; delegates sit outside the fan
of direct votes (A y=95, B y=470, C y=150) so a direct vote never crosses a delegate.

## Facts used (verified on-chain, Intuition testnet)

- Governor "OZGovernor" `0x083c…93d8`, token "Demo Votes" `0x0f44…A14e`
- DelegationManager `0xdb9b…47db3`, enforcer `0xd6d9…cf51` (unverified source; behavior probed by eth_call)
- MultiVault `0x2ece…ab91`; curator `0x653c…eaf9` holds 0.0099 shares on the events→community triple
- Delegator `0xa020…3076`, delegate `0x5565…3E74`; both self-delegated 100 votes at snapshot 52,305,704
- Tally after the tx: Against 200, For 100, Abstain 100; proposal Active

## Design

Reuses the degov-viz system so the two pages read as a pair: limestone ground, two equal poles
(ultramarine = for, ochre = against), Bricolage Grotesque / Newsreader / JetBrains Mono.
Outline = off-chain, filled = on-chain. Hand-written CSS, no animation or UI library.
