import { PORTFOLIO_URL, REPO_URL, SUPPORT_URL } from '../site';
import { ContactDialog } from './ContactDialog';
import { ExternalLink } from './ExternalLink';
import './Footer.scss';

/** Like the footers of my other project pages: years and stack, a joke line, then the links. */
export function Footer() {
	return (
		<footer className="footer">
			<p>2022–2026 · React, React Query, Axios, React Router, Sass</p>
			<p>
				Two weeks, ten made-up users from{' '}
				<ExternalLink href="https://jsonplaceholder.typicode.com" className="footer__link">
					JSONPlaceholder
				</ExternalLink>
				, and a hundred posts nobody can read.
			</p>
			{/* A div, not a p: the Contact me window inside it has headings and paragraphs. */}
			<div>
				<ExternalLink href={PORTFOLIO_URL} className="footer__link">
					Portfolio
				</ExternalLink>
				{' · '}
				<ExternalLink href={REPO_URL} className="footer__link">
					GitHub
				</ExternalLink>
				{' · '}
				<ExternalLink href={SUPPORT_URL} className="footer__link">
					Sponsor me
				</ExternalLink>
				{' · '}
				<ContactDialog />
			</div>
		</footer>
	);
}
