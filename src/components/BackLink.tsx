import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from './icons';
import './BackLink.scss';

/** "← All posts": the way back to the list a detail page came from. */
export function BackLink({ to, children }: { to: string; children: ReactNode }) {
	return (
		<Link to={to} className="back-link">
			<ArrowLeftIcon />
			{children}
		</Link>
	);
}
