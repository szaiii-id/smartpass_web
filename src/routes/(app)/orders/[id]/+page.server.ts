import { fail } from '@sveltejs/kit';

import { ApiError, api } from '#lib/server/api';
import { guarded } from '#lib/server/guard';
import type { OrderDetail } from '#lib/types';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	const id = Number(event.params.id);
	return guarded(event, async (token) => {
		const order = await api<OrderDetail>(`/api/v1/admin/orders/${id}`, token);
		return { order: order.data };
	});
};

export const actions: Actions = {
	verify: async (event) => {
		const id = Number(event.params.id);
		const form = await event.request.formData();
		const decision = String(form.get('decision') ?? '');
		const note = String(form.get('note') ?? '').trim();
		if (decision !== 'approve' && decision !== 'reject') {
			return fail(422, { message: 'Keputusan tidak valid.' });
		}

		try {
			await guarded(event, (token) =>
				api(`/api/v1/admin/orders/${id}/verify`, token, {
					method: 'POST',
					body: JSON.stringify({
						decision,
						...(note ? { note } : {})
					})
				})
			);
		} catch (error) {
			if (error instanceof ApiError) return fail(error.status, { message: error.message });
			throw error;
		}
		return { success: decision === 'approve' ? 'Pembayaran diverifikasi.' : 'Order ditolak dan dibatalkan.' };
	}
};
