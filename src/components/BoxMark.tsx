/*
 * The intuition.box mark (paths from intuition.box/public/brand/logomark-*.svg)
 * with its solid centre swapped for the Intuition mark. The six pieces then
 * orbit the centre: the box turns around the graph. Timing lives in styles.css
 * (.boxmark…); prefers-reduced-motion lands on the final frame.
 *
 * Every animated group is drawn around its own origin (0, 0), so CSS rotate
 * and scale need no transform-origin and behave the same in every browser.
 */

// Centre of the mark's middle circle, in its own 628×669 viewBox.
const CX = 314;
const CY = 334.33;

const PIECES = [
	'M409.38 435.24a17.59 17.59 0 0 1 14.986 2.833l151.971 112.058c11.86 8.745 8.348 27.324-5.885 31.137L246.54 668.049c-11.168 2.992-22.135-5.423-22.135-16.984V498.291a17.584 17.584 0 0 1 13.034-16.985z',
	'M167.139 500.14c10.981-2.918 21.756 5.186 22.09 16.456l.008.539v110.133c0 14.424-16.41 22.714-28.019 14.153L51.663 560.639c-11.86-8.745-8.349-27.324 5.885-31.137z',
	'M605.865 161.053c11.168-2.992 22.135 5.423 22.135 16.984v331.679c0 14.424-16.41 22.713-28.02 14.152L445.911 410.263a17.58 17.58 0 0 1-7.148-14.152V219.315a17.585 17.585 0 0 1 13.033-16.985l18.122-4.856.08-.02 109.555-29.352-.001-.001z',
	'M0 158.942c0-14.424 16.41-22.713 28.02-14.153l2.753 2.03.019.015 151.311 111.571a17.58 17.58 0 0 1 7.134 14.142v176.795a17.585 17.585 0 0 1-13.033 16.986l-18.133 4.857-.069.019-135.867 36.401C10.967 510.597 0 502.182 0 490.62z',
	'M381.46.609c11.168-2.992 22.134 5.424 22.135 16.985v152.773a17.585 17.585 0 0 1-13.034 16.986L218.62 233.418a17.59 17.59 0 0 1-14.986-2.832L51.663 118.528c-11.86-8.745-8.348-27.324 5.885-31.138z',
	'M438.763 41.39c0-14.424 16.41-22.713 28.019-14.153l109.555 80.782c11.859 8.744 8.349 27.32-5.881 31.136l-109.6 29.363c-10.979 2.914-21.751-5.187-22.085-16.455l-.008-.54z',
];

// The Intuition mark (two broken rings, traced in caveat-enforcers-registry/web/IntuitionLogo.tsx),
// drawn in its 400×400 box and scaled so it fills the opening the solid centre leaves.
const RING_SCALE = 0.66;

export function BoxMark() {
	return (
		<svg
			viewBox="-40 -40 708 749"
			className="boxmark"
			role="img"
			aria-label="The intuition.box mark, with the Intuition logo at its centre and the box pieces turning around it"
		>
			<g transform={`translate(${CX} ${CY})`}>
				<g className="boxmark__pieces">
					<g transform={`translate(${-CX} ${-CY})`}>
						{PIECES.map((d, i) => (
							<path key={i} d={d} className="boxmark__piece" />
						))}
					</g>
				</g>

				<circle r="80.384" className="boxmark__core" />

				<g className="boxmark__rings">
					<g transform={`scale(${RING_SCALE}) translate(-200 -200)`}>
						<circle
							cx="200"
							cy="200"
							r="111"
							strokeWidth="18"
							strokeDasharray="643 55"
							strokeDashoffset="22"
							transform="rotate(-35 200 200)"
							className="boxmark__ring"
						/>
						<circle
							cx="200"
							cy="200"
							r="142"
							strokeWidth="14"
							strokeDasharray="210 30 116 30 220 30"
							strokeDashoffset="-18"
							transform="rotate(-35 200 200)"
							className="boxmark__ring"
						/>
					</g>
				</g>
			</g>
		</svg>
	);
}
