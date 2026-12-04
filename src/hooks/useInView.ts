import { useEffect, useRef, useState } from 'react';

/**
 * Marks an element as in view once it crosses the given viewport line.
 * The walkthrough's sticky call stack is driven off these, so the threshold
 * is a band in the middle of the screen rather than the element's own visibility.
 */
export function useInView<T extends HTMLElement>(rootMargin = '-45% 0px -45% 0px') {
	const ref = useRef<T>(null);
	const [inView, setInView] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
			rootMargin,
		});
		io.observe(el);
		return () => io.disconnect();
	}, [rootMargin]);

	return { ref, inView };
}
