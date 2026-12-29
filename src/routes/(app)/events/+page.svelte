<script lang="ts">
	import { enhance } from '$app/forms';

	import Pagination from '#lib/components/Pagination.svelte';
	import { formatDateTime, formatRupiah } from '#lib/format';
	import type { EventItem } from '#lib/types';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();

	let showForm = $state(false);
	let editing = $state<EventItem | null>(null);
	let draft = $state({
		title: '',
		event_date: '',
		location: '',
		price: '',
		quota: ''
	});

	function startCreate() {
		editing = null;
		draft = { title: '', event_date: '', location: '', price: '', quota: '' };
		showForm = true;
	}

	function startEdit(event: EventItem) {
		editing = event;
		draft = {
			title: event.title,
			event_date: event.event_date.replace(' ', 'T').slice(0, 16),
			location: event.location,
			price: String(event.price),
			quota: String(event.quota)
		};
		showForm = true;
	}
</script>

<svelte:head><title>Events · SmartPass Admin</title></svelte:head>

<div class="mb-5 flex flex-wrap items-end justify-between gap-3">
	<div>
		<h2 class="text-2xl font-bold tracking-tight">Events</h2>
		<p class="mt-1 text-sm text-muted">Kelola katalog event dan kuota tiket.</p>
	</div>
	<button class="btn-primary" type="button" onclick={startCreate}>+ Tambah event</button>
</div>

{#if form && 'message' in form}
	<div class="mb-4 rounded-xl border border-danger/20 bg-danger-soft px-4 py-3 text-sm text-danger">
		{form.message}
	</div>
{:else if form && 'success' in form}
	<div class="mb-4 rounded-xl border border-success/20 bg-success-soft px-4 py-3 text-sm text-success">
		{form.success}
	</div>
{/if}

{#if showForm}
	<form
		method="POST"
		action={editing ? '?/update' : '?/create'}
		class="card mb-5 p-5"
		use:enhance={() => {
			return async ({ update }) => {
				await update();
				showForm = false;
			};
		}}
	>
		<div class="mb-4 flex items-center justify-between">
			<h3 class="text-sm font-bold">{editing ? 'Edit event' : 'Event baru'}</h3>
			<button class="text-xs font-semibold text-muted" type="button" onclick={() => (showForm = false)}>
				Tutup
			</button>
		</div>
		{#if editing}<input type="hidden" name="id" value={editing.id} />{/if}

		<div class="grid gap-3 sm:grid-cols-2">
			<label class="block text-xs font-semibold text-slate sm:col-span-2">
				Judul
				<input class="field mt-1.5" name="title" bind:value={draft.title} required maxlength="191" />
			</label>
			<label class="block text-xs font-semibold text-slate">
				Tanggal & waktu
				<input class="field mt-1.5" name="event_date" type="datetime-local" bind:value={draft.event_date} required />
			</label>
			<label class="block text-xs font-semibold text-slate">
				Lokasi
				<input class="field mt-1.5" name="location" bind:value={draft.location} required maxlength="191" />
			</label>
			<label class="block text-xs font-semibold text-slate">
				Harga (Rp)
				<input class="field mt-1.5" name="price" type="number" min="0" step="1000" bind:value={draft.price} required />
			</label>
			<label class="block text-xs font-semibold text-slate">
				Kuota
				<input class="field mt-1.5" name="quota" type="number" min="1" bind:value={draft.quota} required />
			</label>
		</div>

		<div class="mt-4 flex justify-end gap-2">
			<button class="btn-ghost" type="button" onclick={() => (showForm = false)}>Batal</button>
			<button class="btn-primary" type="submit">{editing ? 'Simpan perubahan' : 'Buat event'}</button>
		</div>
	</form>
{/if}

<form method="GET" class="mb-4 flex gap-2">
	<input
		class="field max-w-xs"
		name="search"
		placeholder="Cari judul atau lokasi…"
		value={data.search}
	/>
	<button class="btn-ghost" type="submit">Cari</button>
	{#if data.search}
		<a class="btn-ghost" href="/events">Reset</a>
	{/if}
</form>

<div class="card overflow-hidden">
	<div class="overflow-x-auto">
		<table class="w-full min-w-[640px] text-left">
			<thead class="border-b border-line bg-nested/60">
				<tr>
					<th class="th">Event</th>
					<th class="th">Tanggal</th>
					<th class="th">Harga</th>
					<th class="th">Kuota</th>
					<th class="th text-right">Aksi</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-line">
				{#each data.events.data as event (event.id)}
					<tr class="hover:bg-nested/50">
						<td class="td">
							<p class="font-semibold">{event.title}</p>
							<p class="text-xs text-muted">{event.location}</p>
						</td>
						<td class="td whitespace-nowrap text-xs text-muted">{formatDateTime(event.event_date)}</td>
						<td class="td whitespace-nowrap font-medium">{formatRupiah(event.price)}</td>
						<td class="td whitespace-nowrap text-xs">
							<span class="font-semibold">{event.quota_remaining}</span>
							<span class="text-muted"> / {event.quota}</span>
						</td>
						<td class="td">
							<div class="flex justify-end gap-2">
								<button class="btn-ghost px-2.5 py-1.5 text-xs" type="button" onclick={() => startEdit(event)}>
									Edit
								</button>
								<form
									method="POST"
									action="?/delete"
									use:enhance
									onsubmit={(e) => {
										if (!confirm(`Hapus "${event.title}"?`)) e.preventDefault();
									}}
								>
									<input type="hidden" name="id" value={event.id} />
									<button class="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-danger transition hover:bg-danger-soft" type="submit">
										Hapus
									</button>
								</form>
							</div>
						</td>
					</tr>
				{:else}
					<tr>
						<td class="td py-10 text-center text-sm text-muted" colspan="5">Belum ada event.</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<Pagination
		page={data.events.meta.page}
		perPage={data.events.meta.per_page}
		total={data.events.meta.total}
		basePath="/events"
		query={{ search: data.search }}
	/>
</div>
