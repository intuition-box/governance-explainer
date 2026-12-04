/**
 * Everything on this page that names a contract, an amount or a hash comes from
 * the Intuition testnet, read through the RPC and a callTracer trace of one tx.
 * The enforcer's source is not verified on the explorer; its checks were
 * confirmed by replaying beforeHook with one field changed at a time.
 */

export const EXPLORER = 'https://testnet.explorer.intuition.systems';

export const TX_HASH = '0x270f6a5cc5ec2b5ad33e044487b611bb321c4ef26a356267ecb5c151219386f9';
export const TX_URL = `${EXPLORER}/tx/${TX_HASH}`;
export const TX_LOGS_URL = `${TX_URL}?tab=logs`;

export const short = (h: string, head = 6, tail = 4) => `${h.slice(0, head)}…${h.slice(-tail)}`;

export const ADDR = {
	delegator: '0xa0206d3d36d464d8efd4beec401fbbde680d3076',
	delegate: '0x556551543fc2d6797aa63c9cfcf088197bcc3e74',
	curator: '0x653c22a761177246a112d4151f37ecad4f81eaf9',
	bundler: '0x59776e304a234e3ce908f71fe83bd842e8f4b11d',
	entryPoint: '0x0000000071727de22e5e9d8baf0edac6f37da032',
	delegationManager: '0xdb9b1e94b5b69df7e401ddbede43491141047db3',
	enforcer: '0xd6d9e6d306a5ea77a4331612f502002a7cdbcf51',
	governor: '0x083c6592a1719e65e546339959aca359210393d8',
	token: '0x0f44f7d916e19b04a6291a1fab37fc5178eea14e',
	multiVault: '0x2ece8d4dedcb9918a398528f3fa4688b1d2cab91',
	topicRegistry: '0xcf21593468366b15e5acd159771c86f265c934bd',
} as const;

export const ATOM = {
	governance: '0x2170a6dc3d16526ebbaa965c84b01e9c54717348ad42696f7a218148da139a4a',
	community: '0x6479e40afdd8cd883739746f28a9d2a962230b4b4daeffbecb35984f3ef3a5e3',
	events: '0x1f9944be8488a61b40357180085ac81e199890168816c64985d06a54f3e501d9',
	subDomainOf: '0x9c2e2f2018dbfaa74fd3fd86cd54a62b16e771936f5d342e3751db8d0c046f80',
} as const;

export const TRIPLE = {
	eventsInCommunity: '0xdec9770b8ebea75fccbf51143d6b4f1b82729e8f3b79ae8ab4ea9ad14ebae940',
	communityInGovernance: '0xb0624fd2af7e9d2d2d34f9dd28fad82085e8b81c780305d63aafcf75c673a929',
} as const;

export const PROPOSAL_ID = '0xa2b63129b011b595ff16c2989c3431f6456da641f988b9c5e0aba14ba6c78199';
export const SNAPSHOT_BLOCK = 52_305_704;

/** proposalVotes() after the tx: against, for, abstain. */
export const TALLY = { against: 200, for: 100, abstain: 100 };

export const CURATOR_SHARES = '0.0099';

/** The caveat terms the delegator signed, decoded word by word. */
export const TERMS = [
	{ key: 'domain', value: 'community', raw: ATOM.community },
	{ key: 'predicate', value: 'is a sub-domain of', raw: ATOM.subDomainOf },
	{ key: 'max depth', value: '3 hops', raw: '3' },
	{ key: 'expiry', value: 'none', raw: '0' },
	{ key: 'curator', value: short(ADDR.curator), raw: ADDR.curator },
];

export type Layer =
	| 'wallet'
	| 'bundler'
	| 'account'
	| 'manager'
	| 'enforcer'
	| 'intuition'
	| 'governor';

export const LAYERS: { id: Layer; name: string; addr?: string }[] = [
	{ id: 'wallet', name: 'Delegator signs', addr: ADDR.delegator },
	{ id: 'bundler', name: 'Bundler → EntryPoint', addr: ADDR.entryPoint },
	{ id: 'account', name: 'Delegate smart account', addr: ADDR.delegate },
	{ id: 'manager', name: 'DelegationManager', addr: ADDR.delegationManager },
	{ id: 'enforcer', name: 'Graph Domain Caveat Enforcer', addr: ADDR.enforcer },
	{ id: 'intuition', name: 'Intuition MultiVault', addr: ADDR.multiVault },
	{ id: 'governor', name: 'Governor', addr: ADDR.governor },
];

export type Check = { label: string; detail: string; revert?: string };

export type Step = {
	id: string;
	layer: Layer[];
	title: string;
	body: string;
	facts?: { k: string; v: string; mono?: boolean }[];
	checks?: Check[];
};

export const STEPS: Step[] = [
	{
		id: 'sign',
		layer: ['wallet'],
		title: 'A member lends their vote, but only for one domain',
		body: 'The delegator signs a delegation with the MetaMask Delegation Framework. It is an off-chain permission, so it costs nothing and can be revoked. The caveat attached to it says: you may vote with my weight on any proposal whose topic sits inside "community".',
		facts: [
			{ k: 'delegator', v: short(ADDR.delegator), mono: true },
			{ k: 'delegate', v: short(ADDR.delegate), mono: true },
			{ k: 'caveat', v: 'Graph Domain Caveat Enforcer' },
			{ k: 'scope', v: 'community, up to 3 hops down' },
		],
	},
	{
		id: 'tag',
		layer: ['governor'],
		title: 'The proposal carries a topic',
		body: 'Every proposal on this governor is tagged with an Intuition atom. A small registry maps the proposal id to its topic. This one is about "events".',
		facts: [
			{ k: 'proposal', v: short(PROPOSAL_ID, 10, 6), mono: true },
			{ k: 'topic atom', v: 'events', mono: false },
			{ k: 'atom id', v: short(ATOM.events, 10, 6), mono: true },
			{ k: 'snapshot block', v: SNAPSHOT_BLOCK.toLocaleString('en-US') },
		],
	},
	{
		id: 'send',
		layer: ['bundler', 'account'],
		title: 'The delegate votes once, for both of them',
		body: 'The delegate sends one ERC-4337 user operation. A bundler pays the gas. Inside it, the delegate redeems the delegation and asks to vote Against, listing the delegator and the path from the proposal topic up to the delegated domain.',
		facts: [
			{ k: 'vote', v: 'Against' },
			{ k: 'voter', v: short(ADDR.delegate), mono: true },
			{ k: 'on behalf of', v: short(ADDR.delegator), mono: true },
			{ k: 'path', v: 'events → community' },
		],
	},
	{
		id: 'manager',
		layer: ['manager'],
		title: 'The Delegation Manager checks the signature',
		body: 'The DelegationManager asks the delegator account whether it really signed this delegation, then hands the call to every caveat enforcer before letting it through.',
		checks: [
			{ label: 'Signature is the delegator’s', detail: 'isValidSignature on the delegator account' },
		],
	},
	{
		id: 'enforcer',
		layer: ['enforcer', 'intuition'],
		title: 'The enforcer reads the graph',
		body: 'This is the new part. The enforcer looks up the proposal topic, then walks the path the delegate supplied, one triple at a time, on Intuition. Every rule below was tested by replaying the check with that field changed: each one makes the vote revert.',
		checks: [
			{ label: 'Call goes to the governor', detail: 'target must be the governor', revert: 'InvalidTarget' },
			{ label: 'Call is the vote function', detail: 'selector 0x6c585af0', revert: 'InvalidSelector' },
			{ label: 'Voter is the delegate', detail: 'nobody else can use the weight', revert: '0xb889f66c' },
			{ label: 'Path starts at the proposal topic', detail: 'registry says: events' },
			{
				label: 'events —is a sub-domain of→ community exists',
				detail: `triple ${short(TRIPLE.eventsInCommunity, 10, 6)}`,
			},
			{
				label: 'The curator staked on that triple',
				detail: `${short(ADDR.curator)} holds ${CURATOR_SHARES} shares`,
				revert: '0xd9efa613',
			},
			{ label: 'Path ends at the delegated domain', detail: 'community', revert: '0x5dfdaf80' },
			{ label: 'Within the depth limit', detail: '1 hop ≤ 3', revert: '0x0909ee23' },
			{ label: 'Not expired', detail: 'no expiry set', revert: '0xd9aaf9b7' },
		],
	},
	{
		id: 'count',
		layer: ['governor', 'intuition'],
		title: 'The governor counts both weights',
		body: 'The vote now runs from the delegator’s own account. The governor checks the full topic path up to "governance", reads each member’s balance at the snapshot block, and adds them up under the delegate’s name.',
		facts: [
			{ k: 'delegate’s own weight', v: '100' },
			{ k: 'lent by delegator', v: '100' },
			{ k: 'counted', v: '200 Against' },
			{ k: 'path checked', v: 'events → community → governance' },
		],
	},
];
