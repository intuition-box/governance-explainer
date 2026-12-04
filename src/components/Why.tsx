const POINTS = [
	{
		title: 'Trust follows the subject',
		body: 'You can lend your events vote to the person who runs meetups and keep your treasury vote, or lend it to someone else. One member, many delegates, each for what they know.',
	},
	{
		title: 'The map can grow without new signatures',
		body: 'The enforcer reads the graph when the vote happens. When the community adds a sub-domain under “community”, every existing delegation for “community” covers it from that moment.',
	},
	{
		title: 'The scope is a claim, so it can be contested',
		body: 'The hierarchy is a set of Intuition triples with stake behind them. If a link is wrong, the community can say so on the graph, and the curator can withdraw. No contract upgrade needed.',
	},
	{
		title: 'The permission stays narrow',
		body: 'Only the governor, only the vote function, only for the named delegate, only within the depth limit and before expiry. The delegator can revoke it at any time.',
	},
];

export function Why() {
	return (
		<section className="section" id="why">
			<div className="wrap">
				<p className="u-mono eyebrow">Why it is smarter</p>
				<h2 className="h2">What a scoped delegation changes</h2>
				<div className="points">
					{POINTS.map((p) => (
						<article key={p.title} className="point">
							<h3 className="h3">{p.title}</h3>
							<p>{p.body}</p>
						</article>
					))}
				</div>
				<p className="note">
					One thing it does not restrict: the vote direction. The delegate chooses For, Against or
					Abstain. Lending a vote means trusting judgment, not dictating it.
				</p>
			</div>
		</section>
	);
}
