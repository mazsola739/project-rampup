import { Link } from 'react-router-dom';
import { useUser } from '../api/queries';
import { Avatar } from './Avatar';
import './UserBadge.scss';

/**
 * "by Bret" with the avatar, linking to the user's page. Many cards show the same few users:
 * React Query fetches each user only once and shares the result.
 */
export function UserBadge({ userId, size = 'sm' }: { userId: number; size?: 'sm' | 'md' }) {
	const { data: user } = useUser(userId);
	return (
		<Link to={`/users/${userId}`} className="user-badge">
			<Avatar userId={userId} size={size} />
			<span>
				by <strong>{user?.username ?? '…'}</strong>
			</span>
		</Link>
	);
}
