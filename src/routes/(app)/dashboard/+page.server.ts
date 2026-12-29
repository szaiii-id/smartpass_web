import { api } from '#lib/server/api';
import { guarded } from '#lib/server/guard';
import type { EventList, SalesReport } from '#lib/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	return guarded(event, async (token) => {
		const [events, report] = await Promise.all([
			api<EventList>('/api/v1/admin/events?per_page=5', token),
			api<SalesReport>('/api/v1/admin/reports/sales', token)
		]);
		return { events, report };
	});
};
