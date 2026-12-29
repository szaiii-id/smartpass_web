import { dev } from '$app/env';
import { fail, redirect } from '@sveltejs/kit';

import { ApiError, api } from '#lib/server/api';
import type { LoginResponse } from '#lib/types';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async (event) => {
		const form = await event.request.formData();
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');

		if (!email || !password) {
			return fail(422, { email, message: 'Email dan password wajib diisi.' });
		}

		let result: LoginResponse;
		try {
			result = await api<LoginResponse>('/api/v1/login', null, {
				method: 'POST',
				body: JSON.stringify({ email, password }),
				// Preserve the real client IP so the Go rate limiter sees the
				// browser, not this server. Go trusts it only from TRUSTED_PROXIES.
				headers: { 'X-Forwarded-For': event.getClientAddress() }
			});
		} catch (error) {
			if (error instanceof ApiError) {
				return fail(error.status === 401 ? 401 : 502, {
					email,
					message:
						error.status === 401
							? 'Email atau password salah.'
							: error.message
				});
			}
			return fail(502, { email, message: 'Tidak dapat menghubungi server API.' });
		}

		if (result.user.role !== 'admin') {
			return fail(403, { email, message: 'Akun ini bukan admin.' });
		}

		const cookieOptions = {
			path: '/',
			sameSite: 'lax' as const,
			secure: !dev,
			maxAge: 60 * 60 * 24 * 7
		};
		event.cookies.set('admin_session', result.token, {
			...cookieOptions,
			httpOnly: true
		});
		event.cookies.set('admin_name', result.user.name, {
			...cookieOptions,
			httpOnly: false
		});

		redirect(303, '/dashboard');
	}
};
