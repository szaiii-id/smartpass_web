<script lang="ts">
	import Pagination from '#lib/components/Pagination.svelte';
	import StatusBadge from '#lib/components/StatusBadge.svelte';
	import { formatDateTime, formatRupiah } from '#lib/format';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const paymentTone = (status: string) =>
		status === 'verified' ? 'success' : status === 'rejected' ? 'danger' : 'warning';
	const orderTone = (status: string) =>
		status === 'paid'
			? 'brand'
			: status === 'cancelled'
				? 'danger'
				: status === 'expired'
					? 'warning'
					: 'neutral';
</script>

<svelte:head><title>Orders · SmartPass Admin</title></svelte:head>

<div class="mb-5">
	<h2 class="text-2xl font-bold tracking-tight">Orders</h2>
	<p class="mt-1 text-sm text-muted">Pantau pesanan dan verifikasi bukti pembayaran.</p>
</div>

<form method="GET" class="mb-4 flex flex-wrap items-end gap-2">
	<label class="text-xs font-semibold text-slate">
		Status order
		<select class="field mt-1.5" name="status">
			<option value="">Semua</option>
			<option value="pending" selected={data.status === 'pending'}>Pending</option>
			<option value="paid" selected={data.status === 'paid'}>Paid</option>
			<option value="cancelled" selected={data.status === 'cancelled'}>Cancelled</option>
			<option value="expired" selected={data.status === 'expired'}>Expired</option>
		</select>
	</label>
	<label class="text-xs font-semibold text-slate">
		Pembayaran
		<select class="field mt-1.5" name="payment_status">
			<option value="">Semua</option>
			<option value="unverified" selected={data.payment === 'unverified'}>Belum diverifikasi</option>
			<option value="verified" selected={data.payment === 'verified'}>Terverifikasi</option>
			<option value="rejected" selected={data.payment === 'rejected'}>Ditolak</option>
		</select>
	</label>
	<button class="btn-ghost" type="submit">Terapkan</button>
	{#if data.status || data.payment}
		<a class="btn-ghost" href="/orders">Reset</a>
	{/if}
</form>

<div class="card overflow-hidden">
	<div class="overflow-x-auto">
		<table class="w-full min-w-[760px] text-left">
			<thead class="border-b border-line bg-nested/60">
				<tr>
					<th class="th">Order</th>
					<th class="th">Pembeli</th>
					<th class="th">Event</th>
					<th class="th">Total</th>
					<th class="th">Status</th>
					<th class="th"></th>
				</tr>
			</thead>
			<tbody class="divide-y divide-line">
				{#each data.orders.data as order (order.id)}
					<tr class="hover:bg-nested/50">
						<td class="td">
							<p class="font-semibold">#{order.id}</p>
							<p class="text-[11px] text-muted">{formatDateTime(order.created_at)}</p>
						</td>
						<td class="td">
							<p class="text-sm">{order.user_name}</p>
							<p class="text-[11px] text-muted">{order.user_email}</p>
						</td>
						<td class="td text-sm">
							{order.event_title}
							<p class="text-[11px] text-muted">{order.quantity} tiket</p>
						</td>
						<td class="td font-semibold whitespace-nowrap">{formatRupiah(order.total_amount)}</td>
						<td class="td">
							<div class="flex flex-col items-start gap-1">
								<StatusBadge label={order.status} tone={orderTone(order.status)} />
								<StatusBadge label={order.payment_status} tone={paymentTone(order.payment_status)} />
							</div>
						</td>
						<td class="td text-right">
							<a class="btn-ghost px-2.5 py-1.5 text-xs" href="/orders/{order.id}">Lihat</a>
						</td>
					</tr>
				{:else}
					<tr>
						<td class="td py-10 text-center text-sm text-muted" colspan="6">Tidak ada order.</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<Pagination
		page={data.orders.meta.page}
		perPage={data.orders.meta.per_page}
		total={data.orders.meta.total}
		basePath="/orders"
		query={{ status: data.status, payment_status: data.payment }}
	/>
</div>
