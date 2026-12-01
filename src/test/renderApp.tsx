import { render } from '@testing-library/react';
import {
	AxiosError,
	AxiosHeaders,
	type AxiosResponse,
	type InternalAxiosRequestConfig,
} from 'axios';
import { QueryClient, QueryClientProvider } from 'react-query';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { vi } from 'vitest';
import { api } from '../api/client';
import type { Album, Comment, Photo, Post, Todo, User } from '../api/types';
import { routes } from '../routes';

const user = (id: number): User => ({
	id,
	name: `Test User ${id}`,
	username: `user${id}`,
	email: `User${id}@example.com`,
	address: {
		street: 'Main Street',
		suite: 'Apt. 1',
		city: 'Testville',
		zipcode: '1000',
		geo: { lat: '0', lng: '0' },
	},
	phone: '555-0100',
	website: 'example.com',
	company: { name: 'Test Ltd', catchPhrase: 'Testing all the things', bs: 'tests' },
});

/** A tiny fake JSONPlaceholder: 13 posts, 2 users, a few comments, albums, photos and todos. */
export const db = {
	users: [user(1), user(2)],
	posts: Array.from({ length: 13 }, (_, index): Post => ({
		id: index + 1,
		userId: (index % 2) + 1,
		title: `post title ${index + 1}`,
		body: `post body ${index + 1}`,
	})),
	comments: [1, 2, 3].map((id): Comment => ({
		id,
		postId: 1,
		name: `comment name ${id}`,
		email: `c${id}@example.com`,
		body: `comment body ${id}`,
	})),
	albums: [1, 2].map((id): Album => ({ id, userId: id, title: `album title ${id}` })),
	photos: [1, 2, 3].map((id): Photo => ({
		id,
		albumId: 1,
		title: `photo title ${id}`,
		url: `https://example.com/${id}.jpg`,
		thumbnailUrl: `https://example.com/${id}-thumb.jpg`,
	})),
	todos: [1, 2].map((id): Todo => ({
		id,
		userId: 1,
		title: `todo title ${id}`,
		completed: id === 1,
	})),
};

type Resource = keyof typeof db;

/** An Axios response; like Axios itself, it throws for a status that is not 2xx. */
export function respond(
	config: InternalAxiosRequestConfig,
	data: unknown,
	status = 200,
	headers: Record<string, string> = {},
): AxiosResponse {
	const response = { data, status, statusText: '', headers: new AxiosHeaders(headers), config };
	if (status >= 300) {
		throw new AxiosError(
			`Request failed with status code ${status}`,
			AxiosError.ERR_BAD_REQUEST,
			config,
			null,
			response,
		);
	}
	return response;
}

/** An Axios adapter that answers the app's requests from `db`, the way JSONPlaceholder does. */
async function fakeApi(config: InternalAxiosRequestConfig): Promise<AxiosResponse> {
	const [resource, id, nested] = (config.url ?? '').split('/').filter(Boolean) as [
		Resource,
		string?,
		Resource?,
	];
	let items: { id: number }[] = db[resource] ?? [];

	if (id && nested) {
		const key = `${resource.slice(0, -1)}Id`;
		items = (db[nested] as { id: number }[]).filter(
			(item) => (item as Record<string, unknown>)[key] === Number(id),
		);
	} else if (id) {
		const item = items.find((entry) => entry.id === Number(id));
		return item ? respond(config, item) : respond(config, {}, 404);
	}

	const { _page: page, _limit: limit } = (config.params ?? {}) as {
		_page?: number;
		_limit?: number;
	};
	if (page && limit) {
		return respond(config, items.slice((page - 1) * limit, page * limit), 200, {
			'x-total-count': String(items.length),
		});
	}
	return respond(config, items);
}

/** Renders the whole app at `path`, with the fake API and a fresh cache. */
export function renderApp(path: string) {
	const adapter = vi.fn(fakeApi);
	api.defaults.adapter = adapter;
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	const router = createMemoryRouter(routes, { initialEntries: [path] });
	render(
		<QueryClientProvider client={queryClient}>
			<RouterProvider router={router} />
		</QueryClientProvider>,
	);
	return { router, adapter };
}
