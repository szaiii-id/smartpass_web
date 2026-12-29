import { fail } from '@sveltejs/kit';

import { ApiError, api } from '#lib/server/api';
import { guarded } from '#lib/server/guard';
import type { UserList } from '#lib/types';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	const page = Math.max(1, Number(event.url.searchParams.get('page') ?? '1') || 1);
	const search = event.url.searchParams.get('search') ?? '';

	return guarded(event, async (token) => {
		const users = await api<UserList>(
			`/api/v1/admin/users?page=${page}&per_page=10&search=${encodeURIComponent(search)}`,
			token
		);
		return { users, search };
	});
};

export const actions: Actions = {
	update: async (event) => {
		const form = await event.request.formData();
		const id = Number(form.get('id'));
		const role = String(form.get('role') ?? '');
		const active = String(form.get('is_active') ?? '');
		if (!id) return fail(422, { message: 'User tidak valid.' });

		const payload: Record<string, unknown> = {};
		if (role) payload.role = role;
		if (active === 'true' || active === 'false') payload.is_active = active === 'true';

		try {
			await guarded(event, (token) =>
				api(`/api/v1/admin/users/${id}`, token, {
					method: 'PATCH',
					body: JSON.stringify(payload)
				})
			);
		} catch (error) {
			if (error instanceof ApiError) return fail(error.status, { message: error.message });
			throw error;
		}
		return { success: 'User diperbarui.' };
	}
};
