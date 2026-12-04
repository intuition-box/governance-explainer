import type { ReactNode } from 'react';

// Set this to the place people should go to join the conversation (Discord channel, form…).
const CTA_URL = '';

export function December() {
	return (
		<section className="section december" id="december">
			<div className="wrap december__inner">
				<p className="u-mono eyebrow">December</p>
				<h2 className="december__title">
					First experiment: Intuition.box decentralized governance, built on this work.
				</h2>
				<p className="lede">
					This demo ran on testnet with a demo token. In December, Intuition.box runs its first
					governance experiment on top of it, in two steps.
				</p>
				<ol className="december__steps">
					<li>
						<a href="#step-1">
							<span className="december__n">1</span> Liquid democracy
						</a>
					</li>
					<li>
						<a href="#step-2">
							<span className="december__n">2</span> Liquid meritocracy
						</a>
					</li>
				</ol>
			</div>
		</section>
	);
}

const FACTS = [
	{ k: 'per member', v: '1 vote' },
	{ k: 'every week', v: '1 quest' },
	{ k: 'per quest', v: '$250' },
	{ k: 'winners', v: '3' },
];

const FLOW = [
	{ title: 'A quest goes live', body: 'One quest each week, open to the Intuition.box community.' },
	{ title: 'Members take it on', body: 'Contributions come in during the week.' },
	{
		title: 'The community votes',
		body: 'Every member holds one vote. Cast it yourself, or lend it to someone who knows the domain.',
	},
	{
		title: 'Three winners, a split the vote decides',
		body: 'The vote picks who wins and how the $250 is shared between them.',
	},
];

export function StepOne() {
	return (
		<section className="section quest" id="step-1">
			<div className="wrap quest__inner">
				<p className="u-mono eyebrow">Step 1 · Liquid democracy · from December</p>
				<h2 className="h2">Every member gets one vote. The weekly quest puts it to work.</h2>
				<p className="lede">
					All Intuition.box members start equal: one member, one vote. Each week, the community uses those
					votes to decide who wins the Intuition.box Quest and how the reward is shared, through
					liquid voting.
				</p>

				<dl className="quest__facts">
					{FACTS.map((f) => (
						<div key={f.k}>
							<dt className="u-mono">{f.k}</dt>
							<dd>{f.v}</dd>
						</div>
					))}
				</dl>

				<ol className="quest__flow">
					{FLOW.map((s, i) => (
						<li key={s.title}>
							<span className="quest__num">{i + 1}</span>
							<h3 className="h3">{s.title}</h3>
							<p>{s.body}</p>
						</li>
					))}
				</ol>

				<div className="split" aria-label="The $250 split between three winners is decided by the vote">
					<span className="u-mono">$250 · split decided by the vote</span>
					<div className="split__bar">
						<span style={{ flexGrow: 3 }}>winner ?</span>
						<span style={{ flexGrow: 2 }}>winner ?</span>
						<span style={{ flexGrow: 1.4 }}>winner ?</span>
					</div>
				</div>
			</div>
		</section>
	);
}

const ATLAS_URL = 'https://atlas.box';
const Atlas = () => (
	<a href={ATLAS_URL} target="_blank" rel="noreferrer">
		Atlas
	</a>
);

const INPUTS: { k: string; v: ReactNode; claim: string }[] = [
	{ k: 'from the quest', v: 'Who took part', claim: 'member — completed → quest' },
	{ k: 'from the quest vote', v: 'How the community valued the outcome', claim: 'outcome — valued at → votes' },
	{
		k: 'other claims',
		v: (
			<>
				<Atlas /> skills and trust
			</>
		),
		claim: 'member — has skill → events',
	},
];

// Illustration only: the per-domain weights are invented to show the shape.
const MEMBERS = ['m1', 'm2', 'm3', 'm4'];
const BY_DOMAIN = [
	{ domain: 'events', weights: [1.8, 0.6, 1, 1.4] },
	{ domain: 'treasury', weights: [0.7, 1.6, 1, 0.9] },
];
const MAX = 1.8;

function Bars({ weights, label }: { weights: number[]; label: string }) {
	return (
		<div className="wbars">
			<span className="u-mono wbars__label">{label}</span>
			<div className="wbars__row">
				{weights.map((w, i) => (
					<div key={MEMBERS[i]} className="wbars__item">
						<span className="wbars__bar" style={{ height: `calc((100% - 1.3rem) * ${w / MAX})` }} />
						<span className="wbars__num">{w.toFixed(1)}</span>
					</div>
				))}
			</div>
		</div>
	);
}

export function StepTwo() {
	return (
		<section className="section rep2" id="step-2">
			<div className="wrap rep2__inner">
				<p className="u-mono eyebrow">Step 2 · Liquid meritocracy</p>
				<h2 className="h2">Quest results become reputation</h2>
				<p className="lede">
					Every quest leaves claims on Intuition: who took part, and how much the community valued
					what they delivered. Together with other claims, such as <Atlas /> skills and trust, they weight
					each member’s vote, domain by domain. You still vote yourself or lend your vote; what you
					have shown in a domain decides how much it counts there.
				</p>

				<div className="rep2__flow">
					<ul className="rep2__inputs">
						{INPUTS.map((x) => (
							<li key={x.k}>
								<span className="u-mono">{x.k}</span>
								<b>{x.v}</b>
								<span className="u-hash rep2__claim">{x.claim}</span>
							</li>
						))}
					</ul>
					<span className="rep2__arrow" aria-hidden="true">
						→
					</span>
					<div className="rep2__out">
						<span className="u-mono">voting weight per domain</span>
						<div className="rep2__bars">
							{BY_DOMAIN.map((d) => (
								<Bars key={d.domain} weights={d.weights} label={d.domain} />
							))}
						</div>
						<span className="u-mono rep2__flag">example weights · same four members</span>
					</div>
				</div>
			</div>
		</section>
	);
}

export function ShapeIt() {
	return (
		<section className="cta" id="shape">
			<div className="wrap cta__inner">
				<h2 className="cta__title">Let’s shape it together.</h2>
				<p className="cta__lede">
					What makes a good quest? How should the three winners be chosen, and how should the $250 be
					split? Which claims should count toward reputation? Bring your answers before the first quest
					goes live in December.
				</p>
				{CTA_URL && (
					<a className="cta__button" href={CTA_URL} target="_blank" rel="noreferrer">
						Join the conversation
					</a>
				)}
			</div>
		</section>
	);
}
