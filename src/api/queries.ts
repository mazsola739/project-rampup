import { useQuery } from 'react-query';
import { getJson, getPage } from './client';
import type { Album, Comment, Photo, Post, Todo, User } from './types';

/** Page sizes of the lists. */
export const PAGE_SIZE = {
	posts: 6,
	albums: 6,
	comments: 4,
	photos: 12,
	todos: 5,
} as const;

/*
 * Every request of the app, in one place, as a React Query hook: React Query caches and dedupes
 * by the keys. Paged lists keep showing the previous page while the next one loads. A detail page
 * passes `enabled: false` while it has nothing to ask for yet.
 */

export const usePosts = (page: number) =>
	useQuery(
		['posts', 'page', page],
		({ signal }) => getPage<Post>('posts', page, PAGE_SIZE.posts, signal),
		{ keepPreviousData: true },
	);

export const usePost = (id: number) =>
	useQuery(['posts', id], ({ signal }) => getJson<Post>(`posts/${id}`, signal), {
		enabled: id > 0,
	});

export const usePostComments = (postId: number, enabled: boolean) =>
	useQuery(
		['posts', postId, 'comments'],
		({ signal }) => getJson<Comment[]>(`posts/${postId}/comments`, signal),
		{ enabled },
	);

export const useComments = (page: number) =>
	useQuery(
		['comments', 'page', page],
		({ signal }) => getPage<Comment>('comments', page, PAGE_SIZE.comments, signal),
		{ keepPreviousData: true },
	);

export const useAlbums = (page: number) =>
	useQuery(
		['albums', 'page', page],
		({ signal }) => getPage<Album>('albums', page, PAGE_SIZE.albums, signal),
		{ keepPreviousData: true },
	);

export const useAlbum = (id: number) =>
	useQuery(['albums', id], ({ signal }) => getJson<Album>(`albums/${id}`, signal), {
		enabled: id > 0,
	});

export const useAlbumPhotos = (albumId: number, enabled: boolean) =>
	useQuery(
		['albums', albumId, 'photos'],
		({ signal }) => getJson<Photo[]>(`albums/${albumId}/photos`, signal),
		{ enabled },
	);

/** The first photo of an album, for the cover on the album cards. */
export const useAlbumCover = (albumId: number) =>
	useQuery(
		['albums', albumId, 'cover'],
		async ({ signal }) =>
			(await getPage<Photo>(`albums/${albumId}/photos`, 1, 1, signal)).items[0] ?? null,
	);

export const usePhotos = (page: number) =>
	useQuery(
		['photos', 'page', page],
		({ signal }) => getPage<Photo>('photos', page, PAGE_SIZE.photos, signal),
		{ keepPreviousData: true },
	);

export const usePhoto = (id: number) =>
	useQuery(['photos', id], ({ signal }) => getJson<Photo>(`photos/${id}`, signal), {
		enabled: id > 0,
	});

export const useUsers = () => useQuery(['users'], ({ signal }) => getJson<User[]>('users', signal));

export const useUser = (id: number) =>
	useQuery(['users', id], ({ signal }) => getJson<User>(`users/${id}`, signal), {
		enabled: id > 0,
	});

export const useUserPosts = (userId: number, enabled: boolean) =>
	useQuery(
		['users', userId, 'posts'],
		({ signal }) => getJson<Post[]>(`users/${userId}/posts`, signal),
		{ enabled },
	);

export const useUserAlbums = (userId: number, enabled: boolean) =>
	useQuery(
		['users', userId, 'albums'],
		({ signal }) => getJson<Album[]>(`users/${userId}/albums`, signal),
		{ enabled },
	);

export const useUserTodos = (userId: number, enabled: boolean) =>
	useQuery(
		['users', userId, 'todos'],
		({ signal }) => getJson<Todo[]>(`users/${userId}/todos`, signal),
		{ enabled },
	);

export const useTodos = (page: number) =>
	useQuery(
		['todos', 'page', page],
		({ signal }) => getPage<Todo>('todos', page, PAGE_SIZE.todos, signal),
		{ keepPreviousData: true },
	);
