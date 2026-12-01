import type { ReactNode } from 'react';
import './WithAside.scss';

/** The 2022 page grid: the main list on the left, a smaller list on the right (below on phones). */
export function WithAside({ children, aside }: { children: ReactNode; aside: ReactNode }) {
	return (
		<div className="with-aside">
			<section className="with-aside__main">{children}</section>
			<aside className="with-aside__aside">{aside}</aside>
		</div>
	);
}
