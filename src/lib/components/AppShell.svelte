<script lang="ts">
	import { page } from '$app/state';
	import type { Snippet } from 'svelte';

	import ThemeToggle from './ThemeToggle.svelte';

	let { children, adminName }: { children: Snippet; adminName: string } = $props();

	const items = [
		{ href: '/dashboard', label: 'Dashboard' },
		{ href: '/events', label: 'Events' },
		{ href: '/orders', label: 'Orders' },
		{ href: '/users', label: 'Users' },
		{ href: '/reports', label: 'Reports' }
	];

	const active = (href: string) =>
		page.url.pathname === href || page.url.pathname.startsWith(href + '/');
	const title = $derived(items.find((item) => active(item.href))?.label ?? 'Admin');
</script>

<div class="min-h-screen bg-backdrop md:flex">
	<aside class="hidden flex-col border-r border-line bg-sidebar p-4 md:flex md:w-60">
		<a href="/dashboard" class="flex items-center gap-3 rounded-xl px-2 py-2">
			<span
				class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white"
			>
				<svg
					viewBox="0 0 24 24"
					class="h-5 w-5"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
				>
					<rect x="2" y="5" width="20" height="14" rx="3" />
					<path d="M12 5v14" stroke-dasharray="2 3" />
				</svg>
			</span>
			<span>
				<span class="block text-sm font-bold text-ink">SmartPass</span>
				<span class="block text-[10px] text-muted">Admin console</span>
			</span>
		</a>

		<nav class="mt-6 flex flex-1 flex-col gap-1">
			{#each items as item (item.href)}
				<a
					href={item.href}
					class="rounded-xl px-3 py-2.5 text-sm font-medium transition
						{active(item.href)
						? 'nav-pill-active'
						: 'text-slate hover:bg-nested hover:text-ink'}"
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<p class="px-3 pb-2 text-[10px] leading-relaxed text-muted">
			Aksi admin tercatat di audit log.
		</p>
	</aside>

	<div class="flex min-w-0 flex-1 flex-col">
		<header
			class="sticky top-0 z-10 flex items-center gap-3 border-b border-line bg-canvas/85 px-4 py-3 backdrop-blur"
		>
			<a href="/dashboard" class="flex items-center gap-2 md:hidden">
				<span
					class="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white"
				>
					<svg
						viewBox="0 0 24 24"
						class="h-4.5 w-4.5"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
					>
						<rect x="2" y="5" width="20" height="14" rx="3" />
						<path d="M12 5v14" stroke-dasharray="2 3" />
					</svg>
				</span>
				<span class="text-sm font-bold text-ink">SmartPass</span>
			</a>
			<h1 class="hidden text-sm font-semibold text-ink sm:block">{title}</h1>

			<div class="ml-auto flex items-center gap-2">
				<span class="hidden text-xs text-slate sm:block">{adminName}</span>
				<ThemeToggle />
				<form method="POST" action="/logout">
					<button class="btn-ghost px-3 py-2 text-xs" type="submit">Keluar</button>
				</form>
			</div>
		</header>

		<nav class="flex gap-1 overflow-x-auto border-b border-line bg-sidebar px-3 py-2 md:hidden">
			{#each items as item (item.href)}
				<a
					href={item.href}
					class="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium
						{active(item.href)
						? 'bg-brand-soft text-brand-soft-text'
						: 'text-slate'}"
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<main class="flex-1 p-4 md:p-8">
			{@render children()}
		</main>
	</div>
</div>
