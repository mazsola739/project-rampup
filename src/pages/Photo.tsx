import { Link } from 'react-router-dom';
import { isNotFound } from '../api/client';
import { useAlbum, usePhoto } from '../api/queries';
import { BackLink } from '../components/BackLink';
import { UserBadge } from '../components/UserBadge';
import { ButtonLink, ErrorMessage, Loading, Title } from '../components/ui';
import { useIdParam } from '../components/useIdParam';
import { NotFound } from './NotFound';
import './Photo.scss';

/** JSONPlaceholder has 5000 photos, numbered from 1. */
const PHOTO_COUNT = 5000;

export function Photo() {
	const id = useIdParam();
	const photo = usePhoto(id);
	const album = useAlbum(photo.data?.albumId ?? 0);

	if (!id || isNotFound(photo.error)) return <NotFound what="photo" />;
	if (photo.isError) return <ErrorMessage error={photo.error} onRetry={() => photo.refetch()} />;
	if (!photo.isSuccess) return <Loading label="Loading the photo…" />;

	return (
		<article className="photo">
			<BackLink to={`/albums/${photo.data.albumId}`}>Back to the album</BackLink>
			<Title>
				<span className="title__line">{photo.data.title}</span>
			</Title>
			<figure className="photo__figure">
				<img
					src={photo.data.url}
					alt={photo.data.title}
					width={600}
					height={600}
					className="photo__image"
				/>
				<figcaption className="photo__caption">
					<span>
						Photo #{photo.data.id} in{' '}
						<Link to={`/albums/${photo.data.albumId}`} className="photo__album-link">
							{album.data?.title ?? `album #${photo.data.albumId}`}
						</Link>
					</span>
					{album.data && <UserBadge userId={album.data.userId} />}
				</figcaption>
			</figure>
			<nav aria-label="Photos" className="photo__nav">
				{id > 1 ? <ButtonLink to={`/photos/${id - 1}`}>‹ Previous photo</ButtonLink> : <span />}
				{id < PHOTO_COUNT && <ButtonLink to={`/photos/${id + 1}`}>Next photo ›</ButtonLink>}
			</nav>
		</article>
	);
}
