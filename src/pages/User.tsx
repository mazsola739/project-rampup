import { Link } from 'react-router-dom';
import { isNotFound } from '../api/client';
import { useUser, useUserAlbums, useUserPosts, useUserTodos } from '../api/queries';
import { Avatar } from '../components/Avatar';
import { BackLink } from '../components/BackLink';
import { TodoItem } from '../components/TodoItem';
import { Card, ErrorMessage, Loading, Title } from '../components/ui';
import { useIdParam } from '../components/useIdParam';
import { NotFound } from './NotFound';
import './User.scss';

export function User() {
	const id = useIdParam();
	const user = useUser(id);
	const posts = useUserPosts(id, user.isSuccess);
	const albums = useUserAlbums(id, user.isSuccess);
	const todos = useUserTodos(id, user.isSuccess);

	if (!id || isNotFound(user.error)) return <NotFound what="user" />;
	if (user.isError) return <ErrorMessage error={user.error} onRetry={() => user.refetch()} />;
	if (!user.isSuccess) return <Loading label="Loading the user…" />;

	const { data } = user;
	const done = todos.data?.filter((todo) => todo.completed).length ?? 0;

	return (
		<div className="user">
			<BackLink to="/users">All users</BackLink>

			<Card className="user__card">
				<Avatar userId={data.id} size="lg" />
				<div className="user__info">
					<div>
						<Title>{data.username}</Title>
						<p className="user__name">{data.name}</p>
						<p className="user__motto">“{data.company.catchPhrase}”</p>
					</div>
					<dl className="user__details">
						<dt>Email</dt>
						<dd>
							<a href={`mailto:${data.email.toLowerCase()}`} className="user__email">
								{data.email.toLowerCase()}
							</a>
						</dd>
						<dt>Phone</dt>
						<dd>{data.phone}</dd>
						<dt>Website</dt>
						<dd>{data.website}</dd>
						<dt>Company</dt>
						<dd>{data.company.name}</dd>
						<dt>Address</dt>
						<dd className="user__address">
							{data.address.street}, {data.address.suite}, {data.address.zipcode}{' '}
							{data.address.city}
						</dd>
					</dl>
				</div>
			</Card>

			<div className="user__lists">
				<section className="user__section" aria-labelledby="user-posts">
					<Title as="h3" id="user-posts">
						Posts{posts.data ? ` (${posts.data.length})` : ''}
					</Title>
					{posts.isLoading && <Loading />}
					{posts.isError && <ErrorMessage error={posts.error} onRetry={() => posts.refetch()} />}
					<ul className="user__list">
						{posts.data?.map((post) => (
							<li key={post.id}>
								<Link to={`/posts/${post.id}`} className="user__link">
									{post.title}
								</Link>
							</li>
						))}
					</ul>
				</section>

				<section className="user__section" aria-labelledby="user-albums">
					<Title as="h3" id="user-albums">
						Albums{albums.data ? ` (${albums.data.length})` : ''}
					</Title>
					{albums.isLoading && <Loading />}
					{albums.isError && <ErrorMessage error={albums.error} onRetry={() => albums.refetch()} />}
					<ul className="user__list">
						{albums.data?.map((album) => (
							<li key={album.id}>
								<Link to={`/albums/${album.id}`} className="user__link">
									{album.title}
								</Link>
							</li>
						))}
					</ul>
				</section>

				<section className="user__section" aria-labelledby="user-todos">
					<Title as="h3" id="user-todos">
						Todos{todos.data ? ` (${done} / ${todos.data.length} done)` : ''}
					</Title>
					{todos.isLoading && <Loading />}
					{todos.isError && <ErrorMessage error={todos.error} onRetry={() => todos.refetch()} />}
					<ul className="user__list">
						{todos.data?.map((todo) => (
							<TodoItem key={todo.id} todo={todo} />
						))}
					</ul>
				</section>
			</div>
		</div>
	);
}
