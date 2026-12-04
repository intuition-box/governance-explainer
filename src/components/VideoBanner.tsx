import { useState } from 'react';
import { VIDEO_THUMB, VIDEO_URL } from '../data/links';

const KEY = 'explainer:video-banner-closed';

function isClosed() {
	try {
		return localStorage.getItem(KEY) === '1';
	} catch {
		return false;
	}
}

// Small square card at the top of the page: this explainer was presented live in the
// first 12 minutes of the Mission 10 demo. Closing it is remembered on this device.
export function VideoBanner() {
	const [open, setOpen] = useState(() => !isClosed());
	if (!open) return null;

	const close = () => {
		setOpen(false);
		try {
			localStorage.setItem(KEY, '1');
		} catch {
			/* private mode: it just comes back next visit */
		}
	};

	return (
		<aside className="vbanner" aria-label="Watch the live presentation">
			<a className="vbanner__link" href={VIDEO_URL} target="_blank" rel="noreferrer">
				<span className="vbanner__thumb">
					<img src={VIDEO_THUMB} alt="" loading="lazy" />
					<span className="vbanner__play" aria-hidden="true">
						▶
					</span>
				</span>
				<span className="u-mono vbanner__kicker">Watch it presented</span>
				<span className="vbanner__text">
					This explainer opened the Mission 10 demo, in the first 12&nbsp;minutes.
				</span>
			</a>
			<button type="button" className="vbanner__close" onClick={close} aria-label="Close">
				×
			</button>
		</aside>
	);
}
