import { avatars } from '../assets/users';
import './Avatar.scss';

type Size = 'sm' | 'md' | 'lg';

/** The drawn avatar of a user (there is one for each of the 10 users). */
export function Avatar({ userId, size = 'md' }: { userId: number; size?: Size }) {
	const src = avatars[userId - 1];
	if (!src) {
		return (
			<span className={`avatar avatar--${size} avatar--empty`} aria-hidden="true">
				?
			</span>
		);
	}
	return <img className={`avatar avatar--${size}`} src={src} alt="" loading="lazy" />;
}
