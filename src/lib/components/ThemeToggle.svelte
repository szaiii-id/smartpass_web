<script lang="ts">
	import { onMount } from 'svelte';

	type Mode = 'system' | 'light' | 'dark';

	let mode = $state<Mode>('system');

	onMount(() => {
		mode = (localStorage.getItem('admin-theme') as Mode) ?? 'system';
	});

	function apply(next: Mode) {
		mode = next;
		localStorage.setItem('admin-theme', next);
		const dark =
			next === 'dark' ||
			(next === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
		document.documentElement.classList.toggle('dark', dark);
	}

	function cycle() {
		apply(mode === 'system' ? 'light' : mode === 'light' ? 'dark' : 'system');
	}
</script>

<button
	type="button"
	onclick={cycle}
	class="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-card text-slate transition hover:bg-nested hover:text-ink"
	title="Tema: {mode === 'system' ? 'ikut HP' : mode === 'light' ? 'terang' : 'gelap'}"
	aria-label="Ganti tema"
>
	{#if mode === 'dark'}
		<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="none" stroke="currentColor" stroke-width="1.8">
			<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
		</svg>
	{:else if mode === 'light'}
		<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="none" stroke="currentColor" stroke-width="1.8">
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
		</svg>
	{:else}
		<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="none" stroke="currentColor" stroke-width="1.8">
			<rect x="3" y="4" width="18" height="12" rx="2" />
			<path d="M8 20h8M12 16v4" />
		</svg>
	{/if}
</button>
