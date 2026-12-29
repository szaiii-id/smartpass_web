import { error } from '@sveltejs/kit';

import { api, apiResponse } from '#lib/server/api';
import { guarded } from '#lib/server/guard';
import type { OrderDetail } from '#lib/types';
import type { RequestHandler } from './$types';

/**
 * Streams the payment proof through the server. The browser never sees the Go
 * API URL or the bearer token, and the filename always comes from the order
 * record rather than from the request.
 */
export const GET: RequestHandler = async (event) => {
	const id = Number(event.params.id);
	if (!id) error(404, 'Order tidak ditemukan');

	return guarded(event, async (token) => {
		const order = await api<OrderDetail>(`/api/v1/admin/orders/${id}`, token);
		const proofPath = order.data.payment_proof;
		if (!proofPath) error(404, 'Bukti pembayaran tidak ditemukan');
		// The column stores the full relative path; the endpoint wants the file.
		const filename = proofPath.split('/').pop();
		if (!filename) error(404, 'Bukti pembayaran tidak ditemukan');

		const upstream = await apiResponse(
			`/uploads/proofs/${encodeURIComponent(filename)}`,
			token
		);
		return new Response(upstream.body, {
			headers: {
				'Content-Type': upstream.headers.get('content-type') ?? 'application/octet-stream',
				'Cache-Control': 'private, max-age=60'
			}
		});
	});
};
