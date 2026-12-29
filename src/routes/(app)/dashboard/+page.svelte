<script lang="ts">
	import { formatDate, formatNumber, formatRupiah } from '#lib/format';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const cards = $derived([
		{ label: 'Total event', value: formatNumber(data.events.meta.total) },
		{ label: 'Pendapatan 30 hari', value: formatRupiah(data.report.totals.revenue) },
		{ label: 'Order dibayar', value: formatNumber(data.report.totals.orders) },
		{ label: 'Tiket terjual', value: formatNumber(data.report.totals.tickets) }
	]);
</script>

<svelte:head><title>Dashboard · SmartPass Admin</title></svelte:head>

<section class="relative overflow-hidden rounded-2xl bg-brand p-6 text-white">
	<div class="relative z-10 max-w-xl">
		<p class="text-[11px] font-semibold tracking-[0.2em] text-white/60">SMARTPASS ADMIN</p>
		<h2 class="mt-2 text-2xl font-bold tracking-tight">Semua operasional dalam satu layar</h2>
		<p class="mt-1 text-sm text-white/75">Ringkasan {data.report.from} – {data.report.to}.</p>
		<div class="mt-5 flex flex-wrap gap-2">
			<a class="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#181a22] transition hover:bg-white/90" href="/events">
				Kelola event
			</a>
			<a class="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/25" href="/orders">
				Lihat order
			</a>
		</div>
	</div>
</section>

<div class="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
	{#each cards as card (card.label)}
		<div class="card p-5">
			<div class="flex items-center justify-between">
				<p class="text-xs font-medium text-slate">{card.label}</p>
				<span class="h-2 w-2 rounded-full bg-brand"></span>
			</div>
			<p class="mt-3 text-[26px] leading-none font-bold tracking-tight">{card.value}</p>
		</div>
	{/each}
</div>

<div class="mt-4 grid gap-4 xl:grid-cols-[1.2fr_1fr]">
	<section class="card overflow-hidden">
		<div class="flex items-center justify-between border-b border-line px-4 py-3">
			<h3 class="text-sm font-semibold">Event terbaru</h3>
			<a class="text-xs font-semibold text-brand" href="/events">Semua event →</a>
		</div>
		{#if data.events.data.length === 0}
			<p class="p-6 text-sm text-muted">Belum ada event.</p>
		{:else}
			<ul class="divide-y divide-line">
				{#each data.events.data as event (event.id)}
					<li class="flex items-center gap-3 px-4 py-3 transition hover:bg-nested/60">
						<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-xs font-bold text-brand-soft-text">
							{new Date(event.event_date.replace(' ', 'T')).getDate()}
						</div>
						<div class="min-w-0 flex-1">
							<p class="truncate text-sm font-semibold">{event.title}</p>
							<p class="truncate text-xs text-muted">{formatDate(event.event_date)} · {event.location}</p>
						</div>
						<span class="text-xs font-semibold whitespace-nowrap">{formatRupiah(event.price)}</span>
					</li>
				{/each}
			</ul>
		{/if}
	</section>

	<section class="card overflow-hidden">
		<div class="flex items-center justify-between border-b border-line px-4 py-3">
			<h3 class="text-sm font-semibold">Penjualan per event</h3>
			<a class="text-xs font-semibold text-brand" href="/reports">Laporan →</a>
		</div>
		{#if data.report.events.length === 0}
			<p class="p-6 text-sm text-muted">Belum ada penjualan pada periode ini.</p>
		{:else}
			<ul class="divide-y divide-line">
				{#each data.report.events.slice(0, 5) as row (row.event_id)}
					<li class="flex items-center gap-3 px-4 py-3 transition hover:bg-nested/60">
						<div class="min-w-0 flex-1">
							<p class="truncate text-sm font-semibold">{row.title}</p>
							<p class="text-xs text-muted">{row.orders} order · {row.tickets} tiket</p>
						</div>
						<span class="text-xs font-semibold whitespace-nowrap">{formatRupiah(row.revenue)}</span>
					</li>
				{/each}
			</ul>
		{/if}
	</section>
</div>
