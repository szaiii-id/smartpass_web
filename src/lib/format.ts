const rupiah = new Intl.NumberFormat('id-ID', {
	style: 'currency',
	currency: 'IDR',
	maximumFractionDigits: 0
});

export const formatRupiah = (value: number) => rupiah.format(value);

export const formatNumber = (value: number) =>
	new Intl.NumberFormat('id-ID').format(value);

/** Shortens "2026-12-20 19:00:00" to "20 Des 2026". */
export function formatDate(value: string | null | undefined): string {
	if (!value) return '—';
	const date = new Date(value.replace(' ', 'T'));
	if (Number.isNaN(date.getTime())) return value;
	return date.toLocaleDateString('id-ID', {
		day: '2-digit',
		month: 'short',
		year: 'numeric'
	});
}

export function formatDateTime(value: string | null | undefined): string {
	if (!value) return '—';
	const date = new Date(value.replace(' ', 'T'));
	if (Number.isNaN(date.getTime())) return value;
	return date.toLocaleString('id-ID', {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit'
	});
}
