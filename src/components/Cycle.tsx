import { useMemo } from 'react';

const C = 260; // centre of the loop
const R = 175; // loop radius

// Clockwise from the top. Each label is drawn as up to two short lines.
const NODES = [
	{ angle: -90, lines: ['You vote', 'or lend your vote'] },
	{ angle: 0, lines: ['The community', 'values the outcome'] },
	{ angle: 90, lines: ['Your reputation', 'in the domain updates'] },
	{ angle: 180, lines: ['Your next vote', 'weighs more, or less'] },
];

const at = (deg: number, r = R) => {
	const a = (deg * Math.PI) / 180;
	return { x: C + Math.cos(a) * r, y: C + Math.sin(a) * r };
};

// Arc between two nodes, stopping short of each so the arrowhead stays visible.
function arc(from: number, to: number) {
	const gap = 24;
	const a = at(from + gap);
	const b = at(to - gap);
	return `M${a.x},${a.y} A${R},${R} 0 0 1 ${b.x},${b.y}`;
}

const LOOP = `M${C},${C - R} A${R},${R} 0 1 1 ${C - 0.01},${C - R}`;

// Illustration only: two members starting at one vote and diverging over eight weekly quests.
const WEEKS = [1, 2, 3, 4, 5, 6, 7, 8];
const GOOD = [1, 1.12, 1.24, 1.33, 1.48, 1.6, 1.71, 1.85];
const BAD = [1, 0.88, 0.76, 0.62, 0.51, 0.41, 0.33, 0.26];

const CW = 560;
const CH = 280;
const PAD = { l: 44, r: 96, t: 16, b: 36 };
const x = (w: number) => PAD.l + ((w - 1) / (WEEKS.length - 1)) * (CW - PAD.l - PAD.r);
const y = (v: number) => PAD.t + (1 - v / 2) * (CH - PAD.t - PAD.b);
const line = (vs: number[]) => vs.map((v, i) => `${i ? 'L' : 'M'}${x(WEEKS[i])},${y(v)}`).join(' ');

function Chart() {
	return (
		<svg viewBox={`0 0 ${CW} ${CH}`} className="cyc-chart" role="img" aria-label="Illustration: a good voter's vote grows from 1 to 1.85 over eight weeks, a bad actor's falls from 1 to 0.26">
			{[0, 1, 2].map((v) => (
				<g key={v}>
					<line x1={PAD.l} x2={CW - PAD.r} y1={y(v)} y2={y(v)} className="cyc-grid" />
					<text x={PAD.l - 10} y={y(v) + 4} className="cyc-tick cyc-tick--y">
						{v}
					</text>
				</g>
			))}
			{WEEKS.map((w) => (
				<text key={w} x={x(w)} y={CH - 12} className="cyc-tick">
					{w === 1 ? 'week 1' : w}
				</text>
			))}
			<path d={line(GOOD)} className="cyc-line cyc-line--good" />
			<path d={line(BAD)} className="cyc-line cyc-line--bad" />
			<circle cx={x(8)} cy={y(GOOD[7])} r="5" className="cyc-end cyc-end--good" />
			<circle cx={x(8)} cy={y(BAD[7])} r="5" className="cyc-end cyc-end--bad" />
			<text x={x(8) + 12} y={y(GOOD[7]) + 5} className="cyc-label cyc-label--good">
				good voter
			</text>
			<text x={x(8) + 12} y={y(BAD[7]) + 5} className="cyc-label cyc-label--bad">
				bad actor
			</text>
		</svg>
	);
}

export function Cycle() {
	const reduced = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);

	return (
		<section className="section section--band cycle" id="end-goal">
			<div className="wrap cycle__inner">
				<p className="u-mono eyebrow">End goal</p>
				<h2 className="h2">Your votes become part of your reputation</h2>
				<p className="lede">
					Every vote you cast, and every vote you lend, leaves a trace. When the community values what
					came out of it, that trace feeds your reputation in the domain, and your reputation sets the
					weight of your next vote.
				</p>

				<div className="cycle__grid">
					<svg viewBox="0 0 520 520" className="cyc" role="img" aria-label="A loop: you vote or lend, the community values the outcome, your reputation in the domain updates, your next vote weighs more or less, and it starts again.">
						<defs>
							<marker id="cyc-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
								<path d="M0,0 L10,5 L0,10 z" className="cyc-head" />
							</marker>
						</defs>
						{NODES.map((n, i) => (
							<path key={i} d={arc(n.angle, NODES[(i + 1) % NODES.length].angle + (i === 3 ? 360 : 0))} className="cyc-arc" markerEnd="url(#cyc-head)" />
						))}
						{!reduced && (
							<circle r="7" className="cyc-pulse">
								<animateMotion dur="8s" repeatCount="indefinite" path={LOOP} />
							</circle>
						)}
						<text x={C} y={C - 6} className="cyc-centre">
							a virtuous
						</text>
						<text x={C} y={C + 26} className="cyc-centre">
							cycle
						</text>
						{NODES.map((n, i) => {
							const p = at(n.angle);
							return (
								<g key={`n${i}`}>
									<circle cx={p.x} cy={p.y} r="13" className="cyc-node" />
									<text x={p.x} y={p.y + 5} className="cyc-node__n">
										{i + 1}
									</text>
								</g>
							);
						})}
					</svg>

					<ol className="cycle__steps">
						{NODES.map((n, i) => (
							<li key={i}>
								<span className="cycle__n">{i + 1}</span>
								<span>
									{n.lines[0]} {n.lines[1]}
								</span>
							</li>
						))}
					</ol>
				</div>

				<div className="cycle__out">
					<div className="cycle__chart">
						<Chart />
						<p className="u-mono cycle__flag">illustration · voting weight over eight weekly quests</p>
					</div>
					<div className="cycle__verdicts">
						<div className="verdict-line verdict-line--good">
							<h3 className="h3">Good voters gain power</h3>
							<p>Votes the community later values add to your reputation, so your weight in that domain grows.</p>
						</div>
						<div className="verdict-line verdict-line--bad">
							<h3 className="h3">Bad actors fade away</h3>
							<p>Votes that do not hold up count against you. Over time, your weight shrinks until it barely moves a decision.</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
