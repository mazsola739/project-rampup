import { NavLink, Outlet, ScrollRestoration } from 'react-router-dom';
import background from '../assets/background.jpg';
import { PORTFOLIO_URL } from '../site';
import { ExternalLink } from './ExternalLink';
import { Footer } from './Footer';
import { ThemeToggle } from './ThemeToggle';
import './Layout.scss';

const sections = [
	{ to: '/posts', label: 'Posts' },
	{ to: '/albums', label: 'Albums' },
	{ to: '/users', label: 'Users' },
];

const navLink = ({ isActive }: { isActive: boolean }) =>
	`nav__link${isActive ? ' nav__link--active' : ''}`;

/** The 2022 layout: photo header, grey navigation bar, content, footer. */
export function Layout() {
	return (
		<div className="layout">
			<a href="#main" className="layout__skip">
				Skip to content
			</a>

			<header className="header" style={{ backgroundImage: `url(${background})` }}>
				<div className="header__inner">
					<h1 className="header__title">Awesome site</h1>
				</div>
			</header>

			<nav aria-label="Main" className="nav">
				<div className="nav__inner">
					{sections.map((section) => (
						<NavLink key={section.to} to={section.to} className={navLink}>
							{section.label}
						</NavLink>
					))}
					<div className="nav__end">
						<ExternalLink href={PORTFOLIO_URL} className="nav__portfolio">
							Portfolio
						</ExternalLink>
						<ThemeToggle />
					</div>
				</div>
			</nav>

			<main id="main" className="layout__main">
				<Outlet />
			</main>

			<Footer />
			<ScrollRestoration />
		</div>
	);
}
