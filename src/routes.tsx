import { Navigate, type RouteObject } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Album } from './pages/Album';
import { Albums } from './pages/Albums';
import { NotFound } from './pages/NotFound';
import { Photo } from './pages/Photo';
import { Post } from './pages/Post';
import { Posts } from './pages/Posts';
import { User } from './pages/User';
import { Users } from './pages/Users';

/** The same routes as in 2022, plus a 404 page. */
export const routes: RouteObject[] = [
	{
		element: <Layout />,
		children: [
			{ index: true, element: <Navigate replace to="/posts" /> },
			{ path: 'posts', element: <Posts /> },
			{ path: 'posts/:id', element: <Post /> },
			{ path: 'albums', element: <Albums /> },
			{ path: 'albums/:id', element: <Album /> },
			{ path: 'photos/:id', element: <Photo /> },
			{ path: 'users', element: <Users /> },
			{ path: 'users/:id', element: <User /> },
			{ path: '*', element: <NotFound /> },
		],
	},
];
