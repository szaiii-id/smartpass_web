<script lang="ts">
	import { formatNumber, formatRupiah } from '#lib/format';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const cards = $derived([
		{ label: 'Pendapatan', value: formatRupiah(data.report.totals.revenue) },
		{ label: 'Order dibayar', value: formatNumber(data.report.totals.orders) },
		{ label: 'Tiket terjual', value: formatNumber(data.report.totals.tickets) }
	]);

	function exportCsv() {
		const rows = [
			['Event', 'Order', 'Tiket', 'Pendapatan'],
			...data.report.events.map((row) => [row.title, row.orders, row.tickets, row.revenue])
		];
		const csv = rows
			.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(','))
			.join('\n');
		const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
		const link = document.createElement('a');
		link.href = url;
		link.download = `smartpass-sales-${data.report.from}-${data.report.to}.csv`;
		link.click();
		URL.revokeObjectURL(url);
	}
</script>

<svelte:head><title>Reports · SmartPass Admin</title></svelte:head>

<div class="mb-5 flex flex-wrap items-end justify-between gap-3">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Reports</h2>
		<p class="mt-1 text-sm text-muted">Penjualan {data.report.from} – {data.report.to}.</p>
	</div>
	<button class="btn-ghost" type="button" onclick={exportCsv} disabled={data.report.events.length === 0}>
		Export CSV
	</button>
</div>

<form method="GET" class="mb-5 flex flex-wrap items-end gap-2">
	<label class="text-xs font-semibold text-slate">
		Dari
		<input class="field mt-1.5" type="date" name="from" value={data.from} />
	</label>
	<label class="text-xs font-semibold text-slate">
		Sampai
		<input class="field mt-1.5" type="date" name="to" value={data.to} />
	</label>
	<button class="btn-ghost" type="submit">Terapkan</button>
	{#if data.from || data.to}<a class="btn-ghost" href="/reports">Reset</a>{/if}
</form>

<div class="grid gap-3 sm:grid-cols-3">
	{#each cards as card (card.label)}
		<div class="card p-5">
			<p class="text-xs font-medium text-muted">{card.label}</p>
			<p class="mt-2 text-2xl font-bold tracking-tight">{card.value}</p>
		</div>
	{/each}
</div>

<div class="card mt-5 overflow-hidden">
	<div class="overflow-x-auto">
		<table class="w-full min-w-[560px] text-left">
			<thead class="border-b border-line bg-nested/60">
				<tr>
					<th class="th">Event</th>
					<th class="th text-right">Order</th>
					<th class="th text-right">Tiket</th>
					<th class="th text-right">Pendapatan</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-line">
				{#each data.report.events as row (row.event_id)}
					<tr>
						<td class="td font-medium">{row.title}</td>
						<td class="td text-right">{formatNumber(row.orders)}</td>
						<td class="td text-right">{formatNumber(row.tickets)}</td>
						<td class="td text-right font-semibold">{formatRupiah(row.revenue)}</td>
					</tr>
				{:else}
					<tr><td class="td py-10 text-center text-sm text-muted" colspan="4">Belum ada penjualan pada periode ini.</td></tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>
