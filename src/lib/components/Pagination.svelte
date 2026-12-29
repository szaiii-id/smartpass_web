<script lang="ts">
	let {
		page,
		perPage,
		total,
		basePath,
		query = {}
	}: {
		page: number;
		perPage: number;
		total: number;
		basePath: string;
		query?: Record<string, string>;
	} = $props();

	const pages = $derived(Math.max(1, Math.ceil(total / perPage)));
	const from = $derived(total === 0 ? 0 : (page - 1) * perPage + 1);
	const to = $derived(Math.min(page * perPage, total));

	function link(target: number) {
		const params = new URLSearchParams(query);
		params.set('page', String(target));
		return `${basePath}?${params.toString()}`;
	}
</script>

<div
	class="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3"
>
	<p class="text-xs text-muted">Menampilkan {from}–{to} dari {total}</p>
	<div class="flex items-center gap-2">
		<a
			class="btn-ghost px-3 py-1.5 text-xs {page <= 1 ? 'pointer-events-none opacity-40' : ''}"
			href={link(page - 1)}>Sebelumnya</a
		>
		<span class="text-xs font-semibold text-slate"> {page} / {pages} </span>
		<a
			class="btn-ghost px-3 py-1.5 text-xs {page >= pages ? 'pointer-events-none opacity-40' : ''}"
			href={link(page + 1)}>Berikutnya</a
		>
	</div>
</div>
