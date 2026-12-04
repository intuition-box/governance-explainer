import { FlowScene, allDirect, lend, type SceneDelegate, type ScenePhase } from './FlowScene';

// Four columns: members → delegates (A, B) → their delegate (C) → ballot.
// All three sit outside the fan of direct votes, so those never cross a delegate.
const DELEGATES: SceneDelegate[] = [
	{ id: 'A', x: 450, y: 95 },
	{ id: 'B', x: 450, y: 470 },
	{ id: 'C', x: 690, y: 150 },
];

const COLUMNS = [
	{ label: 'members', x: 150 },
	{ label: 'delegates', x: 450 },
	{ label: 'their delegate', x: 690 },
	{ label: 'ballot', x: 900 },
];

const PHASES: ScenePhase[] = [
	{
		caption: 'Everyone can vote directly.',
		sub: 'Every member has one vote and can cast it on any proposal.',
		members: allDirect(),
	},
	{
		caption: 'Or lend it to someone you trust.',
		sub: 'Four members lend to A, three to B. The rest keep voting themselves.',
		members: lend([['A', [0, 1, 2, 3]], ['B', [7, 8, 9]]]),
	},
	{
		caption: 'Take it back whenever you want.',
		sub: 'One member disagrees with A on this vote and casts their own.',
		members: lend([['A', [0, 1, 2, 3]], ['B', [7, 8, 9]]], [2]),
	},
	{
		caption: 'A delegate can delegate too.',
		sub: 'A trusts C on this one and passes on everything A holds. The votes lent to A follow.',
		members: lend([['A', [0, 1, 3]], ['B', [7, 8, 9]]]),
		route: { A: 'C' },
	},
	{
		caption: 'Trust forms chains.',
		sub: 'B passes on to C as well. C now casts 9 votes: its own, plus four from A and four from B.',
		members: lend([['A', [0, 1, 3]], ['B', [7, 8, 9]]]),
		route: { A: 'C', B: 'C' },
	},
	{
		caption: 'But trust depends on the subject.',
		sub: 'On treasury proposals, these six members trust A, and A votes directly.',
		members: lend([['A', [0, 1, 2, 3, 4, 5]], ['B', [9, 10]]]),
		topic: 'treasury',
	},
	{
		caption: 'But trust depends on the subject.',
		sub: 'On events proposals, the same six trust B, and B passes on to C.',
		members: lend([['A', [9, 10]], ['B', [0, 1, 2, 3, 4, 5]]]),
		route: { B: 'C' },
		topic: 'events',
	},
];

export function Liquid() {
	return (
		<FlowScene
			id="liquid"
			eyebrow="The third way"
			title="Liquid voting"
			tone="dark"
			delegates={DELEGATES}
			columns={COLUMNS}
			phases={PHASES}
			bridge={
				<p>
					Nobody’s vote is lost: the box always counts 15. Most tools still give one delegate every
					subject at once. <a href="#scope">That is the gap this work closes.</a>
				</p>
			}
		/>
	);
}
