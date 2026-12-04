import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

/*
 * A full-screen animated vote-flow scene: twelve members on the left, a few
 * delegates in the middle, one ballot box on the right. Each phase says where
 * every vote goes; the drawing tweens between phases. Used by both the
 * "what DAOs use today" scene and the liquid voting scene.
 */

export type Target = 'ballot' | string;

/**
 * Direct votes run straight from each member to the ballot, fanning between
 * roughly y=150 and y=410 at x=450 and y=220..340 at x=690. Place delegates
 * outside that fan so a direct vote never looks like it passes through one.
 */
export type SceneDelegate = {
	id: string;
	x: number;
	y: number;
	/** Drawn only when a phase shows a blocked hop to it; never holds votes. */
	ghost?: boolean;
};

export type ScenePhase = {
	caption: string;
	sub: string;
	members: Target[];
	/** Where each delegate sends what it holds. Missing means the ballot. */
	route?: Record<string, Target>;
	topic?: string;
	/** A hop the system does not allow, drawn crossed out. */
	blocked?: { from: string; to: string };
};

type Props = {
	id: string;
	eyebrow: string;
	title: string;
	tone: 'light' | 'dark';
	delegates: SceneDelegate[];
	columns: { label: string; x: number }[];
	phases: ScenePhase[];
	bridge: ReactNode;
};

const W = 1000;
const H = 560;
const BALLOT = { x: 900, y: 280 };
const PHASE_MS = 3800;
const TWEEN_MS = 900;

// Members on a loose arc on the left. Fixed jitter so the layout never moves.
const MEMBERS = Array.from({ length: 12 }, (_, i) => {
	const t = i / 11;
	const jitter = [0, 18, -12, 22, -6, 14, -20, 8, -14, 20, -8, 12][i];
	return { x: 110 + Math.sin(t * Math.PI) * 80 + jitter, y: 50 + t * 460 };
});

/** Each [delegate, member indexes] pair lends those members to that delegate; the rest, and `back`, vote directly. */
export function lend(to: [string, number[]][], back: number[] = []): Target[] {
	return MEMBERS.map((_, i) => {
		if (back.includes(i)) return 'ballot';
		const hit = to.find(([, idx]) => idx.includes(i));
		return hit ? hit[0] : 'ballot';
	});
}

export const allDirect = (): Target[] => Array(12).fill('ballot');

const routeOf = (p: ScenePhase, d: string): Target => p.route?.[d] ?? 'ballot';

/** Votes each delegate holds: their own, what members lent, and what other delegates passed on. */
function weights(p: ScenePhase, ds: SceneDelegate[]) {
	const held = (d: string): number =>
		1 +
		p.members.filter((t) => t === d).length +
		ds.filter((x) => !x.ghost && routeOf(p, x.id) === d).reduce((s, x) => s + held(x.id), 0);
	return Object.fromEntries(ds.map((d) => [d.id, held(d.id)])) as Record<string, number>;
}

const radius = (w: number) => 10 + Math.sqrt(w) * 5;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

function useTween(target: number[], instant: boolean) {
	const [value, setValue] = useState(target);
	const from = useRef(target);
	const cur = useRef(target);

	useEffect(() => {
		if (instant) {
			cur.current = target;
			setValue(target);
			return;
		}
		from.current = cur.current;
		const start = performance.now();
		let raf = 0;
		const tick = (now: number) => {
			const k = ease(Math.min(1, (now - start) / TWEEN_MS));
			const next = target.map((v, i) => from.current[i] + (v - from.current[i]) * k);
			cur.current = next;
			setValue(next);
			if (k < 1) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [target, instant]);

	return value;
}

/** Cubic from (x1,y1) to (x2,y2): bend 0 is a straight line, bend 1 an S-curve. */
function curve(x1: number, y1: number, x2: number, y2: number, bend = 1) {
	const mx = (x1 + x2) / 2;
	const mix = (a: number, b: number) => a + (b - a) * bend;
	const c1x = mix(x1 + (x2 - x1) / 3, mx);
	const c1y = mix(y1 + (y2 - y1) / 3, y1);
	const c2x = mix(x1 + ((x2 - x1) * 2) / 3, mx);
	const c2y = mix(y1 + ((y2 - y1) * 2) / 3, y2);
	return `M${x1},${y1} C${c1x},${c1y} ${c2x},${c2y} ${x2},${y2}`;
}

export function FlowScene({ id, eyebrow, title, tone, delegates, columns, phases, bridge }: Props) {
	const live = useMemo(() => delegates.filter((d) => !d.ghost), [delegates]);
	const byId = useMemo(() => new Map(delegates.map((d) => [d.id, d])), [delegates]);
	const voters = MEMBERS.length + live.length;

	const reduced = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
	const { ref, inView } = useInView<HTMLElement>('-35% 0px -35% 0px');
	const [phase, setPhase] = useState(0);
	const [paused, setPaused] = useState(reduced);
	const wasInView = useRef(false);

	// Start from the beginning every time the scene scrolls into view.
	useEffect(() => {
		if (inView && !wasInView.current) setPhase(0);
		wasInView.current = inView;
	}, [inView]);

	useEffect(() => {
		if (!inView || paused) return;
		const t = window.setTimeout(() => setPhase((p) => (p + 1) % phases.length), PHASE_MS);
		return () => window.clearTimeout(t);
	}, [phase, inView, paused, phases.length]);

	const p = phases[phase];
	const w = useMemo(() => weights(p, live), [p, live]);

	// Flat list the drawing needs: per edge [end x, end y, bend], then delegate radii.
	// Direct votes are straight (bend 0); lent votes curve into the delegate (bend 1).
	const target = useMemo(() => {
		const edge = (t: Target) => {
			const e = t === 'ballot' ? BALLOT : (byId.get(t) ?? BALLOT);
			return [e.x, e.y, t === 'ballot' ? 0 : 1];
		};
		const edges = [...p.members.map(edge), ...live.map((d) => edge(routeOf(p, d.id)))];
		return [...edges.flat(), ...live.map((d) => radius(w[d.id]))];
	}, [p, live, w, byId]);
	const v = useTween(target, reduced);
	const END = MEMBERS.length * 3;
	const RAD = END + live.length * 3;

	const edgeClass = (t: Target) => (t === 'ballot' ? 'lq-edge' : 'lq-edge lq-edge--lend');
	const blockedFrom = p.blocked && byId.get(p.blocked.from);
	const blockedTo = p.blocked && byId.get(p.blocked.to);

	return (
		<section ref={ref} className={`liquid liquid--${tone}`} id={id} aria-label={`${title}, animated`}>
			<div className="wrap liquid__inner">
				<header className="liquid__head">
					<p className="u-mono eyebrow">{eyebrow}</p>
					<h2 className="liquid__title">{title}</h2>
				</header>

				<div className="liquid__stage">
					<svg viewBox={`0 0 ${W} ${H}`} className="lq" role="img" aria-label={`${p.caption} ${p.sub}`}>
						<g className="lq-cols" aria-hidden="true">
							{columns.map((c) => (
								<text key={c.label} x={c.x} y={H - 4}>
									{c.label}
								</text>
							))}
						</g>

						{MEMBERS.map((m, i) => (
							<path
								key={`m${i}`}
								d={curve(m.x, m.y, v[i * 3], v[i * 3 + 1], v[i * 3 + 2])}
								className={edgeClass(p.members[i])}
							/>
						))}
						{live.map((d, j) => (
							<path
								key={`e${d.id}`}
								d={curve(d.x, d.y, v[END + j * 3], v[END + j * 3 + 1], v[END + j * 3 + 2])}
								className={`${edgeClass(routeOf(p, d.id))} lq-edge--strong`}
							/>
						))}

						{blockedFrom && blockedTo && (
							<g className="lq-blocked" key={`${blockedFrom.id}-${blockedTo.id}`}>
								<path d={curve(blockedFrom.x, blockedFrom.y, blockedTo.x - 40, blockedTo.y)} />
								<circle cx={blockedTo.x} cy={blockedTo.y} r="24" className="lq-ghost" />
								<text x={blockedTo.x} y={blockedTo.y + 7} className="lq-ghost__label">
									{blockedTo.id}
								</text>
								<text x={blockedTo.x - 40} y={blockedTo.y + 9} className="lq-blocked__x">
									✕
								</text>
								<text x={blockedTo.x} y={blockedTo.y - 40} className="lq-blocked__note">
									no second hop
								</text>
							</g>
						)}

						{MEMBERS.map((m, i) => (
							<circle
								key={`c${i}`}
								cx={m.x}
								cy={m.y}
								r="9"
								className={`lq-member${p.members[i] === 'ballot' ? '' : ' is-lending'}`}
							/>
						))}

						{live.map((d, j) => {
							const r = v[RAD + j];
							const to = routeOf(p, d.id);
							return (
								<g key={`d${d.id}`}>
									<circle cx={d.x} cy={d.y} r={r} className={`lq-delegate${to === 'ballot' ? '' : ' is-passing'}`} />
									<text x={d.x} y={d.y + 7} className="lq-delegate__label">
										{d.id}
									</text>
									<text x={d.x} y={d.y - r - 12} className="lq-weight">
										{to === 'ballot' ? `${w[d.id]} vote${w[d.id] > 1 ? 's' : ''}` : `${w[d.id]} → ${to}`}
									</text>
								</g>
							);
						})}

						<rect x={BALLOT.x - 34} y={BALLOT.y - 34} width="68" height="68" rx="6" className="lq-ballot" />
						<text x={BALLOT.x} y={BALLOT.y + 9} className="lq-ballot__count">
							{voters}
						</text>
						<text x={BALLOT.x} y={BALLOT.y + 62} className="lq-ballot__label">
							votes counted
						</text>

						{p.topic && (
							<g key={p.topic} className="lq-topic">
								<rect x={BALLOT.x - 70} y={BALLOT.y - 104} width="140" height="34" rx="17" />
								<text x={BALLOT.x} y={BALLOT.y - 81}>
									topic: {p.topic}
								</text>
							</g>
						)}
					</svg>
				</div>

				<div className="liquid__caption" aria-live="polite">
					<p className="liquid__line" key={p.caption}>
						{p.caption}
					</p>
					<p className="liquid__sub">{p.sub}</p>
				</div>

				<div className="liquid__controls">
					<div className="liquid__dots" role="tablist" aria-label="Animation steps">
						{phases.map((ph, i) => (
							<button
								key={i}
								type="button"
								id={`${id}-step-${i}`}
								role="tab"
								aria-selected={i === phase}
								aria-label={`Step ${i + 1}: ${ph.caption}${ph.topic ? ` (${ph.topic})` : ''}`}
								className={`liquid__dot${i === phase ? ' is-on' : ''}`}
								onClick={() => setPhase(i)}
							/>
						))}
					</div>
					<button type="button" id={`${id}-play`} className="liquid__play" onClick={() => setPaused(!paused)}>
						{paused ? 'Play' : 'Pause'}
					</button>
				</div>

				<div className="liquid__bridge">{bridge}</div>
			</div>
		</section>
	);
}
