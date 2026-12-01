import type { Todo } from '../api/types';
import { UserBadge } from './UserBadge';
import './TodoItem.scss';

/** A todo with a done / open mark (it was "Completed? YES / NO" in 2022). */
export function TodoItem({ todo, showUser = false }: { todo: Todo; showUser?: boolean }) {
	return (
		<li className={`todo${todo.completed ? ' todo--done' : ''}`}>
			<span className="todo__check" aria-hidden="true">
				{todo.completed ? '✓' : ''}
			</span>
			<div className="todo__body">
				<p className="todo__title">
					{todo.title}
					<span className="sr-only">{todo.completed ? ' (done)' : ' (open)'}</span>
				</p>
				{showUser && <UserBadge userId={todo.userId} />}
			</div>
		</li>
	);
}
