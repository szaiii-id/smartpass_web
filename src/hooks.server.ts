import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.token = event.cookies.get('admin_session') ?? null;
	event.locals.adminName = event.cookies.get('admin_name') ?? 'Admin';

	const isLogin = event.url.pathname === '/login';
	if (!event.locals.token && !isLogin) redirect(303, '/login');
	if (event.locals.token && isLogin) redirect(303, '/dashboard');

	return resolve(event);
};
