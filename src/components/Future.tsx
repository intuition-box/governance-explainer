import { useState } from 'react';

// Illustration only: the multipliers are invented to show the mechanism.
const DOMAINS = [
	{ id: 'events', rep: 1.8, why: '12 peers staked on “has organised → events”' },
	{ id: 'onboarding', rep: 1.3, why: '4 peers staked on “mentors → newcomers”' },
	{ id: 'treasury', rep: 1.0, why: 'no claims about this member in treasury' },
];
const BASE = 1;

export function Future() {
	const [domain, setDomain] = useState(DOMAINS[0].id);
	const d = DOMAINS.find((x) => x.id === domain) ?? DOMAINS[0];

	return (
		<section className="section section--band" id="next">
			<div className="wrap">
				<p className="u-mono eyebrow">What this opens</p>
				<h2 className="h2">Weight that depends on what you know</h2>
				<p className="lede">
					In step 1, every member weighs the same: one vote. The same graph that scopes the delegation can also hold
					what people know: skills, contributions, endorsements, each a claim others stake on. A
					governor could read that reputation per domain and weight votes by it.
				</p>

				<div className="rep">
					<div className="rep__pick" role="radiogroup" aria-label="Proposal domain">
						<p className="u-mono">Same member, proposal about…</p>
						{DOMAINS.map((x) => (
							<button
								key={x.id}
								type="button"
								id={`rep-${x.id}`}
								role="radio"
								aria-checked={x.id === domain}
								className={`rep__opt${x.id === domain ? ' is-on' : ''}`}
								onClick={() => setDomain(x.id)}
							>
								{x.id}
							</button>
						))}
					</div>
					<div className="rep__calc">
						<div className="rep__term">
							<span className="u-mono">votes</span>
							<span className="rep__num">{BASE}</span>
						</div>
						<span className="rep__op">×</span>
						<div className="rep__term">
							<span className="u-mono">reputation in {d.id}</span>
							<span className="rep__num">{d.rep.toFixed(1)}</span>
						</div>
						<span className="rep__op">=</span>
						<div className="rep__term rep__term--out">
							<span className="u-mono">voting weight</span>
							<span className="rep__num">{(BASE * d.rep).toFixed(1)}</span>
						</div>
						<p className="rep__why">{d.why}</p>
					</div>
					<p className="rep__flag u-mono">illustration · not built yet</p>
				</div>

				<ul className="ahead">
					<li>
						<b>Skill-scoped delegation.</b> Lend your vote to whoever the graph says knows the domain
						best, instead of naming a person.
					</li>
					<li>
						<b>Chains of trust.</b> A delegate passes a sub-domain on to someone closer to it, within
						the limits they were given.
					</li>
					<li>
						<b>Agents as delegates.</b> An agent can hold a scoped delegation and vote only where it was
						allowed to.
					</li>
				</ul>
			</div>
		</section>
	);
}
