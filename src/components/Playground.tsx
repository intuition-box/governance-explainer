import { useMemo, useState, type ReactNode } from 'react';

type Node = { id: string; parent: string | null; real: boolean };

const BASE: Node[] = [
	{ id: 'governance', parent: null, real: true },
	{ id: 'community', parent: 'governance', real: true },
	{ id: 'events', parent: 'community', real: true },
	{ id: 'onboarding', parent: 'community', real: false },
	{ id: 'treasury', parent: 'governance', real: false },
	{ id: 'grants', parent: 'treasury', real: false },
];
const MEETUPS: Node = { id: 'meetups', parent: 'events', real: false };

const DOMAIN = 'community';
const MAX_DEPTH = 3;

type Verdict = { ok: boolean; path: string[]; reason: string };

function evaluate(nodes: Node[], topic: string, unstaked: boolean): Verdict {
	const byId = new Map(nodes.map((n) => [n.id, n]));
	const path = [topic];
	let cur = byId.get(topic);
	while (cur && cur.id !== DOMAIN && cur.parent) {
		if (unstaked && cur.id === 'events' && cur.parent === 'community') {
			return {
				ok: false,
				path: [...path, cur.parent],
				reason: 'The curator no longer stakes on “events is a sub-domain of community”, so that link does not count. The vote reverts.',
			};
		}
		path.push(cur.parent);
		cur = byId.get(cur.parent);
	}
	if (cur?.id !== DOMAIN) {
		return {
			ok: false,
			path,
			reason:
				topic === 'governance'
					? '“governance” sits above “community”. Lending your vote for a part does not lend it for the whole.'
					: `No path leads from “${topic}” to “community”. The delegation does not cover it, so the vote reverts.`,
		};
	}
	const hops = path.length - 1;
	if (hops > MAX_DEPTH) {
		return { ok: false, path, reason: `The path is ${hops} hops long. The delegation allows ${MAX_DEPTH}.` };
	}
	return {
		ok: true,
		path,
		reason:
			hops === 0
				? 'The topic is the delegated domain itself.'
				: `${hops} hop${hops > 1 ? 's' : ''} up to “community”, every link staked by the curator. The vote counts both weights.`,
	};
}

export function Playground() {
	const [topic, setTopic] = useState('events');
	const [unstaked, setUnstaked] = useState(false);
	const [withMeetups, setWithMeetups] = useState(false);

	const nodes = useMemo(() => (withMeetups ? [...BASE, MEETUPS] : BASE), [withMeetups]);
	const verdict = useMemo(() => evaluate(nodes, topic, unstaked), [nodes, topic, unstaked]);
	const onPath = new Set(verdict.path);

	const toggleMeetups = () => {
		if (withMeetups && topic === 'meetups') setTopic('events');
		setWithMeetups(!withMeetups);
	};

	const render = (parent: string | null, depth = 0): ReactNode => {
		const kids = nodes.filter((n) => n.parent === parent);
		if (!kids.length) return null;
		return (
			<ul className={depth ? 'tree__kids' : 'tree'}>
				{kids.map((n) => {
					const inScope = evaluate(nodes, n.id, false).ok;
					const cls = [
						'tree__node',
						n.id === topic ? 'is-topic' : '',
						onPath.has(n.id) ? 'is-path' : '',
						inScope ? 'is-scope' : '',
						n.id === DOMAIN ? 'is-domain' : '',
						unstaked && n.id === 'events' ? 'is-cut' : '',
					].join(' ');
					return (
						<li key={n.id}>
							<button
								type="button"
								id={`topic-${n.id}`}
								className={cls}
								aria-pressed={n.id === topic}
								onClick={() => setTopic(n.id)}
							>
								<span>{n.id}</span>
								{!n.real && <span className="tree__ex">example</span>}
								{n.id === DOMAIN && <span className="tree__ex tree__ex--domain">delegated</span>}
							</button>
							{render(n.id, depth + 1)}
						</li>
					);
				})}
			</ul>
		);
	};

	return (
		<section className="section section--band" id="try">
			<div className="wrap">
				<p className="u-mono eyebrow">Try it</p>
				<h2 className="h2">Which proposals does the delegation cover?</h2>
				<p className="lede">
					The delegation from the demo covers <b>community</b>, up to 3 hops down. Pick the topic of a
					new proposal. “governance”, “community” and “events” are the real atoms on testnet; the others
					are examples.
				</p>

				<div className="play">
					<div className="play__tree" role="group" aria-label="Domain map. Pick a proposal topic.">
						{render(null)}
					</div>

					<div className="play__side">
						<div className={`verdict ${verdict.ok ? 'verdict--ok' : 'verdict--no'}`} aria-live="polite">
							<p className="u-mono">proposal topic: {topic}</p>
							<p className="verdict__head">{verdict.ok ? 'Vote allowed' : 'Vote refused'}</p>
							<p className="verdict__path u-hash">{verdict.path.join(' → ')}</p>
							<p>{verdict.reason}</p>
						</div>

						<div className="toggles">
							<label className="toggle" htmlFor="tg-unstake">
								<input
									id="tg-unstake"
									type="checkbox"
									checked={unstaked}
									onChange={(e) => setUnstaked(e.target.checked)}
								/>
								<span>
									<b>The curator unstakes</b> from “events is a sub-domain of community”
								</span>
							</label>
							<label className="toggle" htmlFor="tg-meetups">
								<input id="tg-meetups" type="checkbox" checked={withMeetups} onChange={toggleMeetups} />
								<span>
									<b>Someone adds “meetups”</b> under events, and the curator stakes on it
								</span>
							</label>
							<p className="toggles__note">
								{withMeetups
									? 'The new topic is covered right away. Nobody signed anything new.'
									: 'Both are changes to the graph, not to the delegation.'}
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
