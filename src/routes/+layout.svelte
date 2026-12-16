<script lang="ts">
    import './layout.css'
    import type { LayoutProps } from './$types'

    let { children }: LayoutProps = $props()
</script>

<svelte:head>
    <title>Redirt</title>
</svelte:head>

<p>Redirect chain testing app.</p>

{@render children()}
