import type { ComponentProps } from 'react';

/** A link to another site: it opens in a new tab, and screen readers are told so. */
export function ExternalLink({ children, ...props }: ComponentProps<'a'>) {
	return (
		<a target="_blank" rel="noreferrer" {...props}>
			{children}
			<span className="sr-only"> (opens in a new tab)</span>
		</a>
	);
}
