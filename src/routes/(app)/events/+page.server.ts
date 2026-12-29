import { fail } from '@sveltejs/kit';

import { ApiError, api } from '#lib/server/api';
import { guarded } from '#lib/server/guard';
import type { EventList } from '#lib/types';
import type { Actions, PageServerLoad, RequestEvent } from './$types';

export const load: PageServerLoad = async (event) => {
	const page = Math.max(1, Number(event.url.searchParams.get('page') ?? '1') || 1);
	const search = event.url.searchParams.get('search') ?? '';

	return guarded(event, async (token) => {
		const events = await api<EventList>(
			`/api/v1/admin/events?page=${page}&per_page=10&search=${encodeURIComponent(search)}`,
			token
		);
		return { events, search, page };
	});
};

type EventPayload = {
	title: string;
	event_date: string;
	location: string;
	price: number;
	quota: number;
};

function readEvent(form: FormData): EventPayload | string {
	const title = String(form.get('title') ?? '').trim();
	const rawDate = String(form.get('event_date') ?? '').trim();
	const location = String(form.get('location') ?? '').trim();
	const price = Number(form.get('price'));
	const quota = Number(form.get('quota'));

	if (!title || !rawDate || !location) return 'Semua field wajib diisi.';
	if (!Number.isFinite(price) || price < 0) return 'Harga tidak valid.';
	if (!Number.isInteger(quota) || quota < 1) return 'Kuota minimal 1.';

	// datetime-local is "YYYY-MM-DDTHH:mm"; the API wants "YYYY-MM-DD HH:mm:ss".
	const event_date = rawDate.replace('T', ' ').length === 16 ? rawDate.replace('T', ' ') + ':00' : rawDate.replace('T', ' ');
	return { title, event_date, location, price, quota };
}

async function run(
	event: RequestEvent,
	fn: (token: string) => Promise<unknown>
): Promise<{ success: string } | ReturnType<typeof fail>> {
	try {
		await guarded(event, fn);
		return { success: 'ok' };
	} catch (error) {
		if (error instanceof ApiError) {
			return fail(error.status, { message: error.message });
		}
		throw error;
	}
}

export const actions: Actions = {
	create: async (event) => {
		const payload = readEvent(await event.request.formData());
		if (typeof payload === 'string') return fail(422, { message: payload });
		const result = await run(event, (token) =>
			api('/api/v1/admin/events', token, {
				method: 'POST',
				body: JSON.stringify(payload)
			})
		);
		return 'success' in result ? { success: 'Event berhasil dibuat.' } : result;
	},

	update: async (event) => {
		const form = await event.request.formData();
		const id = Number(form.get('id'));
		if (!id) return fail(422, { message: 'Event tidak valid.' });
		const payload = readEvent(form);
		if (typeof payload === 'string') return fail(422, { message: payload });
		const result = await run(event, (token) =>
			api(`/api/v1/admin/events/${id}`, token, {
				method: 'PATCH',
				body: JSON.stringify(payload)
			})
		);
		return 'success' in result ? { success: 'Event berhasil diperbarui.' } : result;
	},

	delete: async (event) => {
		const form = await event.request.formData();
		const id = Number(form.get('id'));
		if (!id) return fail(422, { message: 'Event tidak valid.' });
		const result = await run(event, (token) =>
			api(`/api/v1/admin/events/${id}`, token, { method: 'DELETE' })
		);
		return 'success' in result ? { success: 'Event berhasil dihapus.' } : result;
	}
};
