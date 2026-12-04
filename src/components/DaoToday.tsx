import { FlowScene, allDirect, lend, type SceneDelegate, type ScenePhase } from './FlowScene';

// Same columns as the liquid scene, but the second-hop delegate only appears to be refused.
const DELEGATES: SceneDelegate[] = [
	// Above and below the fan of direct votes, so those never cross a delegate.
	{ id: 'A', x: 450, y: 95 },
	{ id: 'B', x: 450, y: 470 },
	// Out of the flow into the ballot so the refused hop reads on its own.
	{ id: 'C', x: 700, y: 60, ghost: true },
];

const COLUMNS = [
	{ label: 'token holders', x: 150 },
	{ label: 'delegates', x: 450 },
	{ label: 'ballot', x: 900 },
];

const HANDED = lend([['A', [0, 1, 2, 3, 4]], ['B', [6, 7, 8, 9]]]);

const PHASES: ScenePhase[] = [
	{
		caption: 'Vote yourself.',
		sub: 'Every token holder can vote on any proposal directly.',
		members: allDirect(),
	},
	{
		caption: 'Or hand your full power to one delegate.',
		sub: 'One call, delegate(A), and A holds all of your weight.',
		members: HANDED,
	},
	{
		caption: 'One delegate at a time.',
		sub: 'You can switch to B whenever you want, but your whole weight moves together.',
		members: lend([['A', [0, 1, 2, 3]], ['B', [4, 6, 7, 8, 9]]]),
	},
	{
		caption: 'And the chain stops there.',
		sub: 'A delegate cannot pass your vote on to someone they trust. There is one hop.',
		members: lend([['A', [0, 1, 2, 3]], ['B', [4, 6, 7, 8, 9]]]),
		blocked: { from: 'A', to: 'C' },
	},
];

export function DaoToday() {
	return (
		<FlowScene
			id="today"
			eyebrow="What DAOs use today"
			title="Vote, or hand it all over"
			tone="light"
			delegates={DELEGATES}
			columns={COLUMNS}
			phases={PHASES}
			bridge={
				<p>
					This is the OpenZeppelin <code>ERC20Votes</code> model used by most DAOs:{' '}
					<code>token.delegate(alice)</code> gives one person all of your weight, on every proposal.
				</p>
			}
		/>
	);
}
