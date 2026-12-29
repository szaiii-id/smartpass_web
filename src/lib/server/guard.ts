import { redirect } from '@sveltejs/kit';
import type { RequestEvent } from '@sveltejs/kit';

import { ApiError } from './api';

/**
 * Runs an API call with the admin token. An expired or revoked token clears the
 * cookie and sends the user back to the login page instead of surfacing a 401.
 */
export async function guarded<T>(
	event: RequestEvent,
	fn: (token: string) => Promise<T>
): Promise<T> {
	const token = event.locals.token;
	if (!token) redirect(303, '/login');

	try {
		return await fn(token);
	} catch (error) {
		if (error instanceof ApiError && error.status === 401) {
			event.cookies.delete('admin_session', { path: '/' });
			event.cookies.delete('admin_name', { path: '/' });
			redirect(303, '/login');
		}
		throw error;
	}
}
