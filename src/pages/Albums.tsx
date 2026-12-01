import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PAGE_SIZE, useAlbumCover, useAlbums, usePhotos } from '../api/queries';
import { Pagination } from '../components/Pagination';
import { pageCount } from '../components/paging';
import { UserBadge } from '../components/UserBadge';
import { Card, ErrorMessage, Skeleton, Title } from '../components/ui';
import { usePageParam } from '../components/usePageParam';
import { WithAside } from '../components/WithAside';
import './Albums.scss';

export function Albums() {
	const [page, setPage] = usePageParam();
	const albums = useAlbums(page);
	const pages = pageCount(albums.data?.total ?? 0, PAGE_SIZE.albums);

	return (
		<WithAside aside={<LatestPhotos />}>
			<Title>Albums</Title>
			{albums.isError ? (
				<ErrorMessage error={albums.error} onRetry={() => albums.refetch()} />
			) : (
				<div
					className={`albums${albums.isPreviousData ? ' albums--stale' : ''}`}
					aria-busy={albums.isFetching}
				>
					{albums.data ? (
						albums.data.items.map((album) => (
							<Card key={album.id} flush className="albums__card">
								<AlbumCover albumId={album.id} />
								<div className="albums__content">
									<h3 className="albums__title">
										<Link to={`/albums/${album.id}`} className="albums__link">
											{album.title}
										</Link>
									</h3>
									<UserBadge userId={album.userId} />
								</div>
							</Card>
						))
					) : (
						<Skeleton count={PAGE_SIZE.albums} className="albums__skeleton" />
					)}
				</div>
			)}
			<Pagination
				label="Albums"
				page={page}
				pages={pages}
				onChange={setPage}
				busy={albums.isPreviousData}
			/>
		</WithAside>
	);
}

/** The first photo of the album as its cover. */
function AlbumCover({ albumId }: { albumId: number }) {
	const { data: photo } = useAlbumCover(albumId);
	return (
		<div className="albums__cover">
			{photo && <img src={photo.url} alt="" loading="lazy" className="albums__cover-image" />}
		</div>
	);
}

/** The side column of the albums: all photos, paged on their own. */
function LatestPhotos() {
	const [page, setPage] = useState(1);
	const photos = usePhotos(page);
	const pages = pageCount(photos.data?.total ?? 0, PAGE_SIZE.photos);

	return (
		<>
			<Title as="h3">Photos</Title>
			{photos.isError ? (
				<ErrorMessage error={photos.error} onRetry={() => photos.refetch()} />
			) : (
				<ul className={`latest-photos${photos.isPreviousData ? ' latest-photos--stale' : ''}`}>
					{photos.data ? (
						photos.data.items.map((photo) => (
							<li key={photo.id}>
								<Link to={`/photos/${photo.id}`} className="latest-photos__link">
									<img
										src={photo.thumbnailUrl}
										alt={photo.title}
										loading="lazy"
										className="latest-photos__image"
									/>
								</Link>
							</li>
						))
					) : (
						<Skeleton count={PAGE_SIZE.photos} className="latest-photos__skeleton" />
					)}
				</ul>
			)}
			<Pagination
				label="Photos"
				page={page}
				pages={pages}
				onChange={setPage}
				busy={photos.isPreviousData}
				compact
			/>
		</>
	);
}
