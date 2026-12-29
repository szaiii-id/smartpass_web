import { redirect } from '@sveltejs/kit';

import { api } from '#lib/server/api';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ locals, cookies }) => {
	if (locals.token) {
		try {
			await api('/api/v1/logout', locals.token, { method: 'POST' });
		} catch {
			// Local logout must still succeed when the API is unreachable.
		}
	}
	cookies.delete('admin_session', { path: '/' });
	cookies.delete('admin_name', { path: '/' });
	redirect(303, '/login');
};
