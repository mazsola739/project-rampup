import { isNotFound } from '../api/client';
import { usePost, usePostComments } from '../api/queries';
import { BackLink } from '../components/BackLink';
import { UserBadge } from '../components/UserBadge';
import { ErrorMessage, Loading, Title } from '../components/ui';
import { useIdParam } from '../components/useIdParam';
import { NotFound } from './NotFound';
import './Post.scss';

export function Post() {
	const id = useIdParam();
	const post = usePost(id);
	const comments = usePostComments(id, post.isSuccess);

	if (!id || isNotFound(post.error)) return <NotFound what="post" />;
	if (post.isError) return <ErrorMessage error={post.error} onRetry={() => post.refetch()} />;
	if (!post.isSuccess) return <Loading label="Loading the post…" />;

	return (
		<article className="post">
			<BackLink to="/posts">All posts</BackLink>
			<Title>
				<span className="title__line">{post.data.title}</span>
			</Title>
			<UserBadge userId={post.data.userId} size="md" />
			<p className="post__body">{post.data.body}</p>

			<section className="post__comments" aria-labelledby="comments-title">
				<Title as="h3" id="comments-title">
					Comments{comments.data ? ` (${comments.data.length})` : ''}
				</Title>
				{comments.isLoading && <Loading label="Loading the comments…" />}
				{comments.isError && (
					<ErrorMessage error={comments.error} onRetry={() => comments.refetch()} />
				)}
				<ul className="post__comment-list">
					{comments.data?.map((comment) => (
						<li key={comment.id} className="post__comment">
							<p className="post__comment-name">{comment.name}</p>
							<p className="post__comment-email">{comment.email.toLowerCase()}</p>
							<p className="post__comment-body">{comment.body}</p>
						</li>
					))}
				</ul>
			</section>
		</article>
	);
}
