export function Scope() {
	return (
		<section className="section section--band" id="scope">
			<div className="wrap">
				<p className="u-mono eyebrow">The missing piece</p>
				<h2 className="h2">Give every delegation a scope</h2>
				<p className="lede">
					This proof of concept adds one idea to liquid voting: a delegation names a domain, and it
					only works on proposals inside that domain. It takes three parts.
				</p>

				<div className="parts">
					<article className="part">
						<span className="u-mono part__tag">On the proposal</span>
						<h3 className="h3">A topic</h3>
						<p>Each proposal is tagged with an Intuition atom, such as “events”.</p>
						<div className="triple triple--solo">
							<span className="node node--filled">events</span>
						</div>
					</article>
					<article className="part">
						<span className="u-mono part__tag">On the delegation</span>
						<h3 className="h3">A domain</h3>
						<p>The member who lends their vote picks a domain, such as “community”.</p>
						<div className="triple triple--solo">
							<span className="node node--outline">community</span>
						</div>
					</article>
					<article className="part">
						<span className="u-mono part__tag">On Intuition</span>
						<h3 className="h3">The map between them</h3>
						<p>
							Triples say which domain sits inside which. A curator stakes on the ones that count.
						</p>
						<div className="triple">
							<span className="node node--filled">events</span>
							<span className="edge">is a sub-domain of</span>
							<span className="node node--filled">community</span>
						</div>
					</article>
				</div>

				<p className="rule-line">
					<b>The rule:</b> the vote goes through if the graph can show a path from the proposal’s topic
					up to the delegated domain. The check runs at the moment of voting, so it always reads the
					current graph.
				</p>
				<p className="legend">
					<span className="node node--outline node--sm">outline</span> off-chain, signed
					<span className="node node--filled node--sm">filled</span> on Intuition
				</p>
			</div>
		</section>
	);
}
