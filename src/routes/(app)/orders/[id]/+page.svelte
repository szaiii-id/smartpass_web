<script lang="ts">
	import { enhance } from '$app/forms';

	import StatusBadge from '#lib/components/StatusBadge.svelte';
	import { formatDateTime, formatRupiah } from '#lib/format';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	const order = $derived(data.order);
	const paymentTone = $derived(
		order.payment_status === 'verified' ? 'success' : order.payment_status === 'rejected' ? 'danger' : 'warning'
	);
</script>

<svelte:head><title>Order #{order.id} · SmartPass Admin</title></svelte:head>

<div class="mb-5 flex flex-wrap items-center justify-between gap-3">
	<div>
		<a class="text-xs font-semibold text-brand" href="/orders">← Semua order</a>
		<h2 class="mt-1 text-2xl font-bold tracking-tight">Order #{order.id}</h2>
		<p class="mt-1 text-sm text-muted">{formatDateTime(order.created_at)}</p>
	</div>
	<div class="flex gap-2">
		<StatusBadge
			label={order.status}
			tone={order.status === 'paid'
				? 'brand'
				: order.status === 'cancelled'
					? 'danger'
					: order.status === 'expired'
						? 'warning'
						: 'neutral'}
		/>
		<StatusBadge label={order.payment_status} tone={paymentTone} />
	</div>
</div>

{#if form?.message}
	<div class="mb-4 rounded-xl border border-danger/20 bg-danger-soft px-4 py-3 text-sm text-danger">{form.message}</div>
{:else if form?.success}
	<div class="mb-4 rounded-xl border border-success/20 bg-success-soft px-4 py-3 text-sm text-success">{form.success}</div>
{/if}

<div class="grid gap-4 xl:grid-cols-[1.1fr_1fr]">
	<section class="card p-5">
		<h3 class="text-sm font-bold">Ringkasan</h3>
		<dl class="mt-4 space-y-3 text-sm">
			<div class="flex justify-between gap-4">
				<dt class="text-muted">Pembeli</dt>
				<dd class="text-right font-medium">{order.user_name}<br /><span class="text-xs text-muted">{order.user_email}</span></dd>
			</div>
			<div class="flex justify-between gap-4">
				<dt class="text-muted">Event</dt>
				<dd class="text-right font-medium">{order.event_title}</dd>
			</div>
			<div class="flex justify-between gap-4">
				<dt class="text-muted">Jumlah</dt>
				<dd class="font-medium">{order.quantity} tiket</dd>
			</div>
			<div class="flex justify-between gap-4 border-t border-line pt-3">
				<dt class="font-semibold">Total</dt>
				<dd class="text-lg font-bold text-brand">{formatRupiah(order.total_amount)}</dd>
			</div>
			{#if order.status === 'pending' && order.expires_at}
				<div class="flex justify-between gap-4">
					<dt class="text-muted">Batas bayar</dt>
					<dd class="text-right text-xs font-medium">{formatDateTime(order.expires_at)}</dd>
				</div>
			{/if}
			{#if order.verified_at}
				<div class="flex justify-between gap-4">
					<dt class="text-muted">Diverifikasi</dt>
					<dd class="text-right text-xs">{formatDateTime(order.verified_at)}</dd>
				</div>
			{/if}
			{#if order.verification_note}
				<div class="rounded-lg bg-canvas px-3 py-2 text-xs text-slate">
					Catatan: {order.verification_note}
				</div>
			{/if}
		</dl>
	</section>

	<section class="card p-5">
		<h3 class="text-sm font-bold">Bukti pembayaran</h3>
		{#if order.payment_proof}
			<div class="mt-3 overflow-hidden rounded-xl border border-line bg-nested">
				<img
					class="max-h-[360px] w-full object-contain"
					src="/orders/{order.id}/proof"
					alt="Bukti pembayaran order #{order.id}"
				/>
			</div>
			<p class="mt-2 text-[11px] text-muted">Diambil aman lewat proxy server; file asli: {order.payment_proof}</p>
		{:else}
			<p class="mt-3 text-sm text-muted">Belum ada bukti pembayaran.</p>
		{/if}

		{#if order.status === 'paid'}
			<div class="mt-5 border-t border-line pt-4">
				<h4 class="text-xs font-bold text-slate">Verifikasi pembayaran</h4>
				<form
					method="POST"
					action="?/verify"
					class="mt-2"
					use:enhance
				>
					<textarea class="field" name="note" rows="2" placeholder="Catatan (opsional)…"></textarea>
					<div class="mt-3 flex flex-wrap gap-2">
						<button class="btn-primary" type="submit" name="decision" value="approve">Approve</button>
						<button
							class="btn-danger"
							type="submit"
							name="decision"
							value="reject"
							onclick={(e) => {
								if (!confirm('Tolak pembayaran ini? Order akan dibatalkan dan kuota dikembalikan.')) e.preventDefault();
							}}
						>
							Reject
						</button>
					</div>
				</form>
				<p class="mt-2 text-[11px] text-muted">Reject hanya bisa jika belum ada tiket yang dipakai.</p>
			</div>
		{/if}
	</section>
</div>
