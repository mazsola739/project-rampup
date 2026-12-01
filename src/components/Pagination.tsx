import { pageItems } from './paging';
import './Pagination.scss';

type Props = {
	page: number;
	pages: number;
	onChange: (page: number) => void;
	/** What the list is, for the label: "Posts pages". */
	label: string;
	/** Only previous / next and "2 / 25", for the narrow side columns. */
	compact?: boolean;
	/** True while the next page loads: the buttons wait. */
	busy?: boolean;
};

/**
 * Page navigation: first / previous / page numbers / next / last. In 2022 the full version was
 * written but never wired in; now every list uses it.
 */
export function Pagination({ page, pages, onChange, label, compact = false, busy = false }: Props) {
	if (pages <= 1) return null;
	const go = (target: number) => {
		if (target !== page) onChange(target);
	};

	return (
		<nav aria-label={`${label} pages`} className="pagination">
			{!compact && (
				<button
					type="button"
					className="pagination__button"
					onClick={() => go(1)}
					disabled={page === 1 || busy}
					aria-label="First page"
				>
					«
				</button>
			)}
			<button
				type="button"
				className="pagination__button"
				onClick={() => go(page - 1)}
				disabled={page === 1 || busy}
				aria-label="Previous page"
			>
				‹
			</button>

			{compact ? (
				<span className="pagination__info">
					{page} / {pages}
				</span>
			) : (
				pageItems(page, pages).map((item, index) =>
					item === 'gap' ? (
						// There are at most two gaps, in a fixed place: the index is a stable key.
						<span key={`gap-${index}`} className="pagination__gap" aria-hidden="true">
							…
						</span>
					) : (
						<button
							key={item}
							type="button"
							className={`pagination__button${item === page ? ' pagination__button--current' : ''}`}
							onClick={() => go(item)}
							disabled={busy && item !== page}
							aria-current={item === page ? 'page' : undefined}
							aria-label={`Page ${item}`}
						>
							{item}
						</button>
					),
				)
			)}

			<button
				type="button"
				className="pagination__button"
				onClick={() => go(page + 1)}
				disabled={page === pages || busy}
				aria-label="Next page"
			>
				›
			</button>
			{!compact && (
				<button
					type="button"
					className="pagination__button"
					onClick={() => go(pages)}
					disabled={page === pages || busy}
					aria-label="Last page"
				>
					»
				</button>
			)}
		</nav>
	);
}
