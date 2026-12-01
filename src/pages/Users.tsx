import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PAGE_SIZE, useTodos, useUsers } from '../api/queries';
import { Avatar } from '../components/Avatar';
import { Pagination } from '../components/Pagination';
import { pageCount } from '../components/paging';
import { TodoItem } from '../components/TodoItem';
import { Card, ErrorMessage, Skeleton, Title } from '../components/ui';
import { WithAside } from '../components/WithAside';
import './Users.scss';

export function Users() {
	const users = useUsers();

	return (
		<WithAside aside={<LatestTodos />}>
			<Title>Users</Title>
			{users.isError ? (
				<ErrorMessage error={users.error} onRetry={() => users.refetch()} />
			) : (
				<div className="users" aria-busy={users.isFetching}>
					{users.data ? (
						users.data.map((user) => (
							<Card key={user.id} className="users__card">
								<div className="users__head">
									<Avatar userId={user.id} />
									<div className="users__names">
										<h3 className="users__username">
											<Link to={`/users/${user.id}`} className="users__link">
												{user.username}
											</Link>
										</h3>
										<p className="users__name">{user.name}</p>
									</div>
								</div>
								<dl className="users__details">
									<dt>Email</dt>
									<dd>{user.email.toLowerCase()}</dd>
									<dt>Phone</dt>
									<dd>{user.phone}</dd>
									<dt>City</dt>
									<dd>{user.address.city}</dd>
									<dt>Company</dt>
									<dd>{user.company.name}</dd>
								</dl>
							</Card>
						))
					) : (
						<Skeleton count={6} className="users__skeleton" />
					)}
				</div>
			)}
		</WithAside>
	);
}

/** The side column of the users: all todos, paged on their own. */
function LatestTodos() {
	const [page, setPage] = useState(1);
	const todos = useTodos(page);
	const pages = pageCount(todos.data?.total ?? 0, PAGE_SIZE.todos);

	return (
		<>
			<Title as="h3">Todos</Title>
			{todos.isError ? (
				<ErrorMessage error={todos.error} onRetry={() => todos.refetch()} />
			) : (
				<ul className={`latest-todos${todos.isPreviousData ? ' latest-todos--stale' : ''}`}>
					{todos.data ? (
						todos.data.items.map((todo) => <TodoItem key={todo.id} todo={todo} showUser />)
					) : (
						<Skeleton count={PAGE_SIZE.todos} className="latest-todos__skeleton" />
					)}
				</ul>
			)}
			<Pagination
				label="Todos"
				page={page}
				pages={pages}
				onChange={setPage}
				busy={todos.isPreviousData}
				compact
			/>
		</>
	);
}
