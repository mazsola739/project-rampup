import type { InternalAxiosRequestConfig } from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { respond } from '../test/renderApp';
import { api, ApiError, getJson, getPage, isNotFound } from './client';

/** Answers every request with `data`, and returns the mock to look at the requests. */
const answer = (data: unknown, status = 200, headers: Record<string, string> = {}) => {
	const adapter = vi.fn(async (config: InternalAxiosRequestConfig) =>
		respond(config, data, status, headers),
	);
	api.defaults.adapter = adapter;
	return adapter;
};

describe('getJson', () => {
	it('GETs a resource from JSONPlaceholder', async () => {
		const adapter = answer({ id: 1, title: 'hello' });
		await expect(getJson('posts/1')).resolves.toEqual({ id: 1, title: 'hello' });
		expect(adapter.mock.calls[0]?.[0]).toMatchObject({
			baseURL: 'https://jsonplaceholder.typicode.com',
			url: 'posts/1',
		});
	});

	it('throws an ApiError with the status for a failed request', async () => {
		answer({}, 404);
		const error = await getJson('posts/999').catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 404, message: 'Not found.' });
		expect(isNotFound(error)).toBe(true);
	});

	it('names the status of other failures', async () => {
		answer({}, 500);
		const error = await getJson('posts').catch((caught: unknown) => caught);
		expect(error).toMatchObject({ message: 'The request failed (HTTP 500).' });
		expect(isNotFound(error)).toBe(false);
	});
});

describe('getPage', () => {
	it('asks for one page and reads the size of the whole list', async () => {
		const adapter = answer([{ id: 7 }], 200, { 'x-total-count': '100' });
		await expect(getPage('posts', 2, 6)).resolves.toEqual({ items: [{ id: 7 }], total: 100 });
		expect(adapter.mock.calls[0]?.[0]).toMatchObject({
			url: 'posts',
			params: { _page: 2, _limit: 6 },
		});
	});

	it('counts the items when the header is missing', async () => {
		answer([{ id: 1 }, { id: 2 }]);
		await expect(getPage('posts', 1, 6)).resolves.toMatchObject({ total: 2 });
	});
});
