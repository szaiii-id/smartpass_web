import { API_BASE_URL } from '$app/env/private';

const BASE = API_BASE_URL ?? 'http://127.0.0.1:8000';

export class ApiError extends Error {
	constructor(
		public status: number,
		message: string
	) {
		super(message);
	}
}

/** Server-side JSON call to the Go API. Never runs in the browser. */
export async function api<T>(
	path: string,
	token: string | null,
	init: RequestInit = {}
): Promise<T> {
	const headers = new Headers(init.headers);
	headers.set('Accept', 'application/json');
	if (token) headers.set('Authorization', `Bearer ${token}`);
	if (init.body && !headers.has('Content-Type')) {
		headers.set('Content-Type', 'application/json');
	}

	const res = await fetch(`${BASE}${path}`, { ...init, headers });
	const text = await res.text();
	let body: unknown = null;
	if (text) {
		try {
			body = JSON.parse(text);
		} catch {
			body = text;
		}
	}
	if (!res.ok) {
		const message =
			typeof body === 'object' && body !== null && 'message' in body
				? String((body as { message: unknown }).message)
				: `Request gagal (${res.status})`;
		throw new ApiError(res.status, message);
	}
	return body as T;
}

/** Raw response for binary content such as payment proofs. */
export async function apiResponse(
	path: string,
	token: string
): Promise<Response> {
	const res = await fetch(`${BASE}${path}`, {
		headers: { Authorization: `Bearer ${token}` }
	});
	if (!res.ok) throw new ApiError(res.status, `Request gagal (${res.status})`);
	return res;
}
