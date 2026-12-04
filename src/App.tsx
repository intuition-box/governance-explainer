import { useEffect } from 'react';
import { Accountability } from './components/Accountability';
import { December, ShapeIt, StepOne, StepTwo } from './components/Close';
import { Cycle } from './components/Cycle';
import { DaoToday } from './components/DaoToday';
import { Future } from './components/Future';
import { Hero } from './components/Hero';
import { Liquid } from './components/Liquid';
import { Models } from './components/Models';
import { Playground } from './components/Playground';
import { Scope } from './components/Scope';
import { VideoBanner } from './components/VideoBanner';
import { Walkthrough } from './components/Walkthrough';
import { Why } from './components/Why';

export function App() {
	// The page renders after load, so the browser's own jump to #section misses. Redo it once.
	useEffect(() => {
		const id = window.location.hash.slice(1);
		if (id) document.getElementById(id)?.scrollIntoView();
	}, []);

	return (
		<>
			<VideoBanner />
			<Hero />
			<main>
				<Models />
				<DaoToday />
				<Liquid />
				<Scope />
				<Walkthrough />
				<Accountability />
				<Playground />
				<Why />
				<December />
				<StepOne />
				<Future />
				<StepTwo />
				<Cycle />
				<ShapeIt />
			</main>
		</>
	);
}
