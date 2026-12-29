import { api } from '#lib/server/api';
import { guarded } from '#lib/server/guard';
import type { SalesReport } from '#lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	const from = event.url.searchParams.get('from') ?? '';
	const to = event.url.searchParams.get('to') ?? '';

	return guarded(event, async (token) => {
		const query = new URLSearchParams();
		if (from) query.set('from', from);
		if (to) query.set('to', to);
		const report = await api<SalesReport>(
			`/api/v1/admin/reports/sales${query.size ? `?${query.toString()}` : ''}`,
			token
		);
		return { report, from, to };
	});
};
