<script lang="ts">
	let {
		label,
		tone = 'neutral'
	}: {
		label: string;
		tone?: 'success' | 'warning' | 'danger' | 'info' | 'brand' | 'neutral';
	} = $props();

	const tones: Record<string, string> = {
		success: 'badge-success',
		warning: 'badge-warning',
		danger: 'badge-danger',
		info: 'badge-info',
		brand: 'badge-brand',
		neutral: 'badge-neutral'
	};
</script>

<span class={tones[tone] ?? tones.neutral}>{label}</span>
