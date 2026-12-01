import axios from 'axios';
import type { Page } from './types';

const API_URL = 'https://jsonplaceholder.typicode.com';

/** One Axios instance for every request of the app, as in 2022. */
export const api = axios.create({ baseURL: API_URL });

/** A response that is not 2xx, e.g. 404 for a post that does not exist. */
export class ApiError extends Error {
	readonly status: number;

	constructor(status: number, path: string) {
		super(status === 404 ? 'Not found.' : `The request failed (HTTP ${status}).`);
		this.name = 'ApiError';
		this.status = status;
		this.cause = path;
	}
}

// Every failed response becomes an ApiError, so the pages only need to know about one error type.
api.interceptors.response.use(undefined, (error: unknown) => {
	if (axios.isAxiosError(error) && error.response) {
		throw new ApiError(error.response.status, error.config?.url ?? '');
	}
	throw error;
});

/** Whether a request failed because the resource does not exist. */
export const isNotFound = (error: unknown) => error instanceof ApiError && error.status === 404;

/** GETs one resource or a whole list, e.g. `getJson<User>('users/1')`. */
export async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
	const { data } = await api.get<T>(path, { signal });
	return data;
}

/**
 * GETs one page of a list, e.g. `getPage<Post>('posts', 2, 6)`. JSONPlaceholder pages with
 * `_page` and `_limit` and sends the size of the whole list in the X-Total-Count header.
 */
export async function getPage<T>(
	path: string,
	page: number,
	limit: number,
	signal?: AbortSignal,
): Promise<Page<T>> {
	const { data, headers } = await api.get<T[]>(path, {
		params: { _page: page, _limit: limit },
		signal,
	});
	const total = Number(headers['x-total-count'] ?? data.length);
	return { items: data, total: Number.isFinite(total) ? total : data.length };
}
