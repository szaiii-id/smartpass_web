import { api } from '#lib/server/api';
import { guarded } from '#lib/server/guard';
import type { OrderList } from '#lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	const page = Math.max(1, Number(event.url.searchParams.get('page') ?? '1') || 1);
	const status = event.url.searchParams.get('status') ?? '';
	const payment = event.url.searchParams.get('payment_status') ?? '';

	return guarded(event, async (token) => {
		const orders = await api<OrderList>(
			`/api/v1/admin/orders?page=${page}&per_page=10&status=${encodeURIComponent(status)}&payment_status=${encodeURIComponent(payment)}`,
			token
		);
		return { orders, status, payment };
	});
};
