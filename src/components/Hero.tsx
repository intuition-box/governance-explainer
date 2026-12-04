import { APP_URL } from '../data/links';
import { BoxMark } from './BoxMark';

export function Hero() {
	return (
		<header className="hero">
			<div className="wrap hero__grid">
				<div className="hero__copy">
					<p className="u-mono hero__eyebrow">intuition.box · deGov · Mission 10</p>
					<h1 className="hero__title">
						Intuition.box <em>decentralized governance</em>
					</h1>
					<p className="hero__lede">
						Built 100% on claims made on the Intuition graph.
					</p>
					<p className="hero__body">
						Who can vote on what, who you trust in which domain, how much each vote weighs: none of it
						is hard-coded. It is all read from claims the community makes, and stakes on, in Intuition.
					</p>
					<p className="hero__proof">
						Working on testnet today. <a href="#walkthrough">Follow one real vote</a>, from signature to
						tally, or{' '}
						<a href={APP_URL} target="_blank" rel="noreferrer">
							try the Mission 10 app
						</a>
						.
					</p>
				</div>

				<div className="hero__mark">
					<BoxMark />
				</div>
			</div>
		</header>
	);
}
