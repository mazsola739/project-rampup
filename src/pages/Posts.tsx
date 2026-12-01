import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PAGE_SIZE, useComments, usePosts } from '../api/queries';
import { Pagination } from '../components/Pagination';
import { pageCount } from '../components/paging';
import { UserBadge } from '../components/UserBadge';
import { ButtonLink, Card, ErrorMessage, Skeleton, Title } from '../components/ui';
import { usePageParam } from '../components/usePageParam';
import { WithAside } from '../components/WithAside';
import './Posts.scss';

export function Posts() {
	const [page, setPage] = usePageParam();
	const posts = usePosts(page);
	const pages = pageCount(posts.data?.total ?? 0, PAGE_SIZE.posts);

	return (
		<WithAside aside={<LatestComments />}>
			<Title>Posts</Title>
			{posts.isError ? (
				<ErrorMessage error={posts.error} onRetry={() => posts.refetch()} />
			) : (
				<div
					className={`posts${posts.isPreviousData ? ' posts--stale' : ''}`}
					aria-busy={posts.isFetching}
				>
					{posts.data ? (
						posts.data.items.map((post) => (
							<Card key={post.id}>
								<h3 className="posts__title">{post.title}</h3>
								<UserBadge userId={post.userId} />
								<p className="posts__body">{post.body}</p>
								<ButtonLink
									to={`/posts/${post.id}`}
									className="posts__read"
									aria-label={`Read post: ${post.title}`}
								>
									Read post
								</ButtonLink>
							</Card>
						))
					) : (
						<Skeleton count={PAGE_SIZE.posts} className="posts__skeleton" />
					)}
				</div>
			)}
			<Pagination
				label="Posts"
				page={page}
				pages={pages}
				onChange={setPage}
				busy={posts.isPreviousData}
			/>
		</WithAside>
	);
}

/** The side column of the posts: the latest comments, paged on their own. */
function LatestComments() {
	const [page, setPage] = useState(1);
	const comments = useComments(page);
	const pages = pageCount(comments.data?.total ?? 0, PAGE_SIZE.comments);

	return (
		<>
			<Title as="h3">Comments</Title>
			{comments.isError ? (
				<ErrorMessage error={comments.error} onRetry={() => comments.refetch()} />
			) : (
				<ul
					className={`latest-comments${comments.isPreviousData ? ' latest-comments--stale' : ''}`}
				>
					{comments.data ? (
						comments.data.items.map((comment) => (
							<li key={comment.id} className="latest-comments__item">
								<p className="latest-comments__body">{comment.body}</p>
								<p className="latest-comments__meta">
									<Link to={`/posts/${comment.postId}`} className="latest-comments__link">
										on post #{comment.postId}
									</Link>{' '}
									· {comment.email.toLowerCase()}
								</p>
							</li>
						))
					) : (
						<Skeleton count={PAGE_SIZE.comments} className="latest-comments__skeleton" />
					)}
				</ul>
			)}
			<Pagination
				label="Comments"
				page={page}
				pages={pages}
				onChange={setPage}
				busy={comments.isPreviousData}
				compact
			/>
		</>
	);
}
