import { ButtonLink, Title } from '../components/ui';
import './NotFound.scss';

/** 404: for unknown addresses and for posts, albums, photos or users that do not exist. */
export function NotFound({ what = 'page' }: { what?: string }) {
	return (
		<div className="not-found">
			<p className="not-found__code" aria-hidden="true">
				404
			</p>
			<Title>This {what} is not here</Title>
			<p className="not-found__text">Maybe one of the rice-ball cats ate it.</p>
			<ButtonLink to="/posts" className="button--center">
				Go to the posts
			</ButtonLink>
		</div>
	);
}
