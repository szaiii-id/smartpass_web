<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<svelte:head>
	<title>Masuk · SmartPass Admin</title>
</svelte:head>

<div class="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
	<aside class="hidden flex-col justify-between bg-brand p-12 text-white lg:flex">
		<div class="flex items-center gap-3">
			<div class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
				<svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8">
					<rect x="2" y="5" width="20" height="14" rx="3" />
					<path d="M12 5v14" stroke-dasharray="2 3" />
				</svg>
			</div>
			<span class="text-lg font-bold">SmartPass</span>
		</div>

		<div>
			<p class="text-xs font-medium tracking-[0.2em] text-white/60">ADMIN CONSOLE</p>
			<h1 class="mt-4 text-4xl leading-tight font-bold">
				Kelola event,<br />pesanan, dan tiket<br />dalam satu panel.
			</h1>
			<p class="mt-4 max-w-sm text-sm text-white/70">
				Akses khusus admin SmartPass. Semua aksi tercatat di audit log.
			</p>
		</div>

		<p class="text-xs text-white/50">Internal tool · SmartPass 2026</p>
	</aside>

	<main class="flex items-center justify-center p-6">
		<form method="POST" use:enhance class="w-full max-w-sm">
			<h2 class="text-2xl font-bold">Masuk</h2>
			<p class="mt-1 text-sm text-muted">Gunakan akun admin SmartPass.</p>

			{#if form?.message}
				<div class="mt-5 rounded-xl border border-danger/20 bg-danger-soft px-4 py-3 text-sm text-danger">
					{form.message}
				</div>
			{/if}

			<label class="mt-6 block text-xs font-semibold text-slate" for="email">Email</label>
			<input
				id="email"
				class="field mt-2"
				name="email"
				type="email"
				autocomplete="username"
				value={form?.email ?? 'admin@smartpass.id'}
				required
			/>

			<label class="mt-4 block text-xs font-semibold text-slate" for="password">Password</label>
			<input
				id="password"
				class="field mt-2"
				name="password"
				type="password"
				autocomplete="current-password"
				required
			/>

			<button class="btn-primary mt-6 w-full" type="submit">Masuk</button>
			<p class="mt-6 text-center text-xs text-muted">
				Demo: admin@smartpass.id / admin123
			</p>
		</form>
	</main>
</div>
