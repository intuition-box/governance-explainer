const MODELS = [
	{
		name: 'Direct',
		line: 'Everyone votes on everything.',
		cost: 'Nobody has time to read every proposal, so turnout collapses.',
		shape: 'direct',
	},
	{
		name: 'Representative',
		line: 'You pick one person to vote on everything for you.',
		cost: 'One person holds your voice on every subject, whether they know it or not.',
		shape: 'rep',
	},
] as const;

function Diagram({ shape }: { shape: (typeof MODELS)[number]['shape'] }) {
	// Five members on the left, the decision on the right.
	const ys = [14, 32, 50, 68, 86];
	return (
		<svg viewBox="0 0 160 100" className="model__svg" aria-hidden="true">
			{ys.map((y, i) =>
				shape === 'direct' ? (
					<line key={i} x1="18" y1={y} x2="142" y2="50" />
				) : (
					<line key={i} x1="18" y1={y} x2="80" y2="50" />
				),
			)}
			{shape === 'rep' && <line x1="80" y1="50" x2="142" y2="50" className="thick" />}
			{ys.map((y, i) => (
				<circle key={i} cx="18" cy={y} r="5" />
			))}
			{shape === 'rep' && <circle cx="80" cy="50" r="7" />}
			<rect x="136" y="40" width="20" height="20" rx="2" className="ballot" />
		</svg>
	);
}

export function Models() {
	return (
		<section className="section" id="models">
			<div className="wrap">
				<p className="u-mono eyebrow">How groups decide</p>
				<h2 className="h2">Two classic ways to decide together</h2>
				<div className="models models--two">
					{MODELS.map((m) => (
						<article key={m.name} className="model">
							<Diagram shape={m.shape} />
							<h3 className="model__name">{m.name}</h3>
							<p>{m.line}</p>
							<p className="model__cost">{m.cost}</p>
						</article>
					))}
				</div>

				<p className="models__next">
					Most DAOs blend the two. <a href="#today">Here is how that works on-chain.</a>
				</p>
			</div>
		</section>
	);
}
