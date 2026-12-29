<script lang="ts">
	import { enhance } from '$app/forms';

	import Pagination from '#lib/components/Pagination.svelte';
	import StatusBadge from '#lib/components/StatusBadge.svelte';
	import { formatDate } from '#lib/format';
	import type { ActionData, PageData } from './$types';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<svelte:head><title>Users · SmartPass Admin</title></svelte:head>

<div class="mb-5">
	<h2 class="text-2xl font-bold tracking-tight">Users</h2>
	<p class="mt-1 text-sm text-muted">
		Ubah role atau nonaktifkan akun. Perubahan role/status langsung mencabut sesi lama.
	</p>
</div>

{#if form?.message}
	<div class="mb-4 rounded-xl border border-danger/20 bg-danger-soft px-4 py-3 text-sm text-danger">{form.message}</div>
{:else if form?.success}
	<div class="mb-4 rounded-xl border border-success/20 bg-success-soft px-4 py-3 text-sm text-success">{form.success}</div>
{/if}

<form method="GET" class="mb-4 flex gap-2">
	<input class="field max-w-xs" name="search" placeholder="Cari nama atau email…" value={data.search} />
	<button class="btn-ghost" type="submit">Cari</button>
	{#if data.search}<a class="btn-ghost" href="/users">Reset</a>{/if}
</form>

<div class="card overflow-hidden">
	<div class="overflow-x-auto">
		<table class="w-full min-w-[680px] text-left">
			<thead class="border-b border-line bg-nested/60">
				<tr>
					<th class="th">User</th>
					<th class="th">Role</th>
					<th class="th">Status</th>
					<th class="th">Dibuat</th>
					<th class="th text-right">Aksi</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-line">
				{#each data.users.data as user (user.id)}
					<tr class="hover:bg-nested/50">
						<td class="td">
							<p class="font-semibold">{user.name}</p>
							<p class="text-xs text-muted">{user.email}</p>
						</td>
						<td class="td">
							<form method="POST" action="?/update" use:enhance id="user-{user.id}">
								<input type="hidden" name="id" value={user.id} />
								<select class="field" name="role">
									<option value="customer" selected={user.role === 'customer'}>Customer</option>
									<option value="officer" selected={user.role === 'officer'}>Officer</option>
									<option value="admin" selected={user.role === 'admin'}>Admin</option>
								</select>
							</form>
						</td>
						<td class="td">
							<form method="POST" action="?/update" use:enhance>
								<input type="hidden" name="id" value={user.id} />
								<input type="hidden" name="role" value={user.role} />
								<select class="field" name="is_active">
									<option value="true" selected={user.is_active}>Aktif</option>
									<option value="false" selected={!user.is_active}>Nonaktif</option>
								</select>
							</form>
						</td>
						<td class="td text-xs text-muted">{formatDate(user.created_at)}</td>
						<td class="td">
							<div class="flex items-center justify-end gap-2">
								<StatusBadge label={user.is_active ? 'Aktif' : 'Nonaktif'} tone={user.is_active ? 'success' : 'neutral'} />
								<button class="btn-primary px-3 py-1.5 text-xs" type="submit" form="user-{user.id}">Simpan</button>
							</div>
						</td>
					</tr>
				{:else}
					<tr><td class="td py-10 text-center text-sm text-muted" colspan="5">Tidak ada user.</td></tr>
				{/each}
			</tbody>
		</table>
	</div>

	<Pagination page={data.users.meta.page} perPage={data.users.meta.per_page} total={data.users.meta.total} basePath="/users" query={{ search: data.search }} />
</div>
