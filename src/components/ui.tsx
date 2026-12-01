import type { ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './ui.scss';

/** Section title in the script font of the 2022 design. */
export function Title({
	as: Tag = 'h2',
	id,
	children,
}: {
	as?: 'h1' | 'h2' | 'h3';
	id?: string;
	children: ReactNode;
}) {
	return (
		<Tag id={id} className={`title title--${Tag}`}>
			{children}
		</Tag>
	);
}

/** A card: the grey boxes of the 2022 design, with rounded corners. `flush`: no padding. */
export function Card({
	className = '',
	flush = false,
	...props
}: ComponentProps<'article'> & { flush?: boolean }) {
	return <article className={`card${flush ? ' card--flush' : ''} ${className}`} {...props} />;
}

/** The "Click" button of 2022, now a real link with a meaningful label. */
export function ButtonLink({ className = '', ...props }: ComponentProps<typeof Link>) {
	return <Link className={`button button--end ${className}`} {...props} />;
}

export function Button({ className = '', ...props }: ComponentProps<'button'>) {
	return <button type="button" className={`button ${className}`} {...props} />;
}

/** Placeholder blocks while a list loads; `className` gives them their size. */
export function Skeleton({ count = 3, className }: { count?: number; className: string }) {
	return (
		<>
			{Array.from({ length: count }, (_, index) => (
				<div key={index} className={`skeleton ${className}`} aria-hidden="true" />
			))}
		</>
	);
}

/** Loading message for screen readers and a spinner for everyone else. */
export function Loading({ label = 'Loading…' }: { label?: string }) {
	return (
		<p role="status" className="loading">
			<span className="loading__spinner" />
			{label}
		</p>
	);
}

/** Error box with a retry button. */
export function ErrorMessage({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
	const message = error instanceof Error ? error.message : 'Something went wrong.';
	return (
		<div role="alert" className="error">
			<p>
				<strong>Oops!</strong> {message}
			</p>
			{onRetry && <Button onClick={onRetry}>Try again</Button>}
		</div>
	);
}
