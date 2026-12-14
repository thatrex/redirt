<script lang="ts">
    import './layout.css'
    import favicon from '#lib/assets/favicon.svg'
    import type { LayoutProps } from './$types'

    let { children }: LayoutProps = $props()

    /*
	// redirect w/o histroy
	location.replace("https://example.com/")
	// redirect w/ histroy
	location.assign("https://example.com/")
	// redirect w/ histroy
	location.href = "https://example.com/"
	*/
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
