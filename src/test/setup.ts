import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { setLogger } from 'react-query';
import { afterEach } from 'vitest';
import { api } from '../api/client';

// React Query 3 logs every failed request; the 404 tests fail requests on purpose.
setLogger({ log: () => {}, warn: () => {}, error: () => {} });

// The tests swap the Axios adapter for a fake JSONPlaceholder: put the real one back after each.
const realAdapter = api.defaults.adapter;

afterEach(() => {
	cleanup();
	localStorage.clear();
	api.defaults.adapter = realAdapter;
});
