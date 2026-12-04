import { useEffect, useState } from 'react';
import { APP_URL } from '../data/links';
import { LAYERS, STEPS, TALLY, TX_URL, short, type Layer, type Step } from '../data/tx';
import { useInView } from '../hooks/useInView';

function StepCard({ step, index, onActive }: { step: Step; index: number; onActive: (i: number) => void }) {
	const { ref, inView } = useInView<HTMLElement>();
	useEffect(() => {
		if (inView) onActive(index);
	}, [inView, index, onActive]);

	return (
		<article ref={ref} className={`step${inView ? ' is-active' : ''}`} id={`step-${step.id}`}>
			<span className="step__num">{index + 1}</span>
			<div className="step__body">
				<h3 className="h3">{step.title}</h3>
				<p>{step.body}</p>
				{step.facts && (
					<dl className="facts">
						{step.facts.map((f) => (
							<div key={f.k}>
								<dt className="u-mono">{f.k}</dt>
								<dd className={f.mono ? 'u-hash' : undefined}>{f.v}</dd>
							</div>
						))}
					</dl>
				)}
				{step.checks && (
					<ul className="checks">
						{step.checks.map((c) => (
							<li key={c.label}>
								<span className="checks__mark" aria-hidden="true">
									✓
								</span>
								<span className="checks__text">
									<b>{c.label}</b>
									<span>{c.detail}</span>
								</span>
								{c.revert && <span className="u-hash checks__revert">else {c.revert}</span>}
							</li>
						))}
					</ul>
				)}
				{step.id === 'count' && <Tally />}
			</div>
		</article>
	);
}

function Tally() {
	const total = TALLY.against + TALLY.for + TALLY.abstain;
	const rows = [
		{ k: 'Against', v: TALLY.against, cls: 'against', note: 'this tx: 100 own + 100 lent' },
		{ k: 'For', v: TALLY.for, cls: 'for', note: 'other voters' },
		{ k: 'Abstain', v: TALLY.abstain, cls: 'abstain', note: 'other voters' },
	];
	return (
		<div className="tally" aria-label="Proposal tally after the transaction">
			{rows.map((r) => (
				<div key={r.k} className="tally__row">
					<span className="tally__k">{r.k}</span>
					<span className="tally__bar">
						<span className={`tally__fill tally__fill--${r.cls}`} style={{ width: `${(r.v / total) * 100}%` }} />
					</span>
					<span className="tally__v">{r.v}</span>
					<span className="tally__note">{r.note}</span>
				</div>
			))}
			<p className="u-mono tally__state">proposal state: active</p>
		</div>
	);
}

function Stack({ active }: { active: Layer[] }) {
	return (
		<ol className="stack" aria-label="Contracts involved, outermost first">
			{LAYERS.map((l, i) => (
				<li
					key={l.id}
					className={`stack__layer${active.includes(l.id) ? ' is-on' : ''}`}
					style={{ marginLeft: `${Math.min(i, 4) * 0.6}rem` }}
				>
					<span className="stack__name">{l.name}</span>
					{l.addr && <span className="u-hash stack__addr">{short(l.addr)}</span>}
				</li>
			))}
		</ol>
	);
}

export function Walkthrough() {
	const [active, setActive] = useState(0);

	return (
		<section className="section" id="walkthrough">
			<div className="wrap">
				<p className="u-mono eyebrow">Step by step</p>
				<h2 className="h2">One real vote, from signature to tally</h2>
				<p className="lede">
					Transaction{' '}
					<a href={TX_URL} target="_blank" rel="noreferrer" className="u-hash">
						0x270f…86f9
					</a>{' '}
					on the Intuition testnet, decoded call by call. The same flow runs live in the{' '}
					<a href={APP_URL} target="_blank" rel="noreferrer">
						Mission 10 app
					</a>
					.
				</p>

				<div className="walk">
					<aside className="walk__rail">
						<p className="u-mono">Where we are</p>
						<Stack active={STEPS[active].layer} />
					</aside>
					<div className="walk__steps">
						{STEPS.map((s, i) => (
							<StepCard key={s.id} step={s} index={i} onActive={setActive} />
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
