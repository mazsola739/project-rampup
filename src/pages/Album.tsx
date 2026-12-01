import { Link } from 'react-router-dom';
import { isNotFound } from '../api/client';
import { useAlbum, useAlbumPhotos } from '../api/queries';
import { BackLink } from '../components/BackLink';
import { UserBadge } from '../components/UserBadge';
import { ErrorMessage, Loading, Skeleton, Title } from '../components/ui';
import { useIdParam } from '../components/useIdParam';
import { NotFound } from './NotFound';
import './Album.scss';

export function Album() {
	const id = useIdParam();
	const album = useAlbum(id);
	const photos = useAlbumPhotos(id, album.isSuccess);

	if (!id || isNotFound(album.error)) return <NotFound what="album" />;
	if (album.isError) return <ErrorMessage error={album.error} onRetry={() => album.refetch()} />;
	if (!album.isSuccess) return <Loading label="Loading the album…" />;

	return (
		<div className="album">
			<BackLink to="/albums">All albums</BackLink>
			<Title>
				<span className="title__line">{album.data.title}</span>
			</Title>
			<UserBadge userId={album.data.userId} size="md" />
			{photos.isError && <ErrorMessage error={photos.error} onRetry={() => photos.refetch()} />}
			<ul className="album__photos">
				{photos.data ? (
					photos.data.map((photo) => (
						<li key={photo.id}>
							<Link to={`/photos/${photo.id}`} className="album__link">
								<img
									src={photo.thumbnailUrl}
									alt={photo.title}
									loading="lazy"
									className="album__image"
								/>
							</Link>
						</li>
					))
				) : (
					<Skeleton count={16} className="album__skeleton" />
				)}
			</ul>
		</div>
	);
}
