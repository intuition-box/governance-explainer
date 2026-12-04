import { ADDR, PROPOSAL_ID, TX_LOGS_URL, short } from '../data/tx';

const delegate = short(ADDR.delegate);
const delegator = short(ADDR.delegator);

// Events emitted by the demo tx, as read from its receipt.
const CHOICE = [
	{ k: 'event', v: 'VoteCastWithParams' },
	{ k: 'voter', v: delegate },
	{ k: 'proposal', v: short(PROPOSAL_ID, 8, 4) },
	{ k: 'support', v: 'Against' },
	{ k: 'weight', v: '200' },
];

const SOURCES = [
	{ from: delegate, to: delegate, w: 100, note: 'the delegate’s own votes' },
	{ from: delegator, to: delegate, w: 100, note: 'lent by the delegator' },
];

export function Accountability() {
	return (
		<section className="section accountable" id="accountable">
			<div className="wrap accountable__inner">
				<p className="u-mono eyebrow">Accountable on both ends</p>
				<h2 className="h2">The delegator signs their name to the vote too</h2>
				<p className="lede">
					With today’s DAO delegation, a proposal only records the delegate: one address, one total.
					The people whose tokens made up that total stay out of the record. Here, every vote leaves
					two traces on chain, so a delegator answers for where their votes went, not only the
					delegate.
				</p>

				<div className="traces">
					<article className="trace">
						<div className="trace__head">
							<span className="trace__n">1</span>
							<div>
								<h3 className="h3">How the votes were used</h3>
								<p>The delegate’s choice, on the proposal.</p>
							</div>
						</div>
						<dl className="trace__log">
							{CHOICE.map((r) => (
								<div key={r.k}>
									<dt className="u-mono">{r.k}</dt>
									<dd className={r.v === 'Against' ? 'pole pole--against' : 'u-hash'}>{r.v}</dd>
								</div>
							))}
						</dl>
					</article>

					<article className="trace">
						<div className="trace__head">
							<span className="trace__n">2</span>
							<div>
								<h3 className="h3">Whose votes they were</h3>
								<p>One record per source of weight, on the same proposal.</p>
							</div>
						</div>
						<ul className="trace__sources">
							{SOURCES.map((s) => (
								<li key={s.from + s.note}>
									<span className="u-hash">{s.from}</span>
									<span className="trace__arrow" aria-hidden="true">
										→
									</span>
									<span className="u-hash">{s.to}</span>
									<b>{s.w}</b>
									<span className="trace__note">{s.note}</span>
								</li>
							))}
						</ul>
						<p className="trace__extra">
							Plus <code>RedeemedDelegation</code>, naming {delegator} as the delegator, and the vote call
							itself was sent from the delegator’s own account.
						</p>
					</article>
				</div>

				<div className="compare">
					<div>
						<span className="u-mono">Today’s DAO delegation</span>
						<p>The proposal shows the delegate’s vote and total weight. Who contributed it has to be rebuilt from older delegation history.</p>
					</div>
					<div>
						<span className="u-mono">This proof of concept</span>
						<p>The proposal shows the delegate’s vote and each delegator behind it, written in the same transaction.</p>
					</div>
				</div>

				<p className="accountable__foot">
					That second trace is what step 2 builds on later: a member can be judged on the votes they
					cast and on the votes they lent.{' '}
					<a href={TX_LOGS_URL} target="_blank" rel="noreferrer">
						See both traces in the transaction logs
					</a>
				</p>
			</div>
		</section>
	);
}
