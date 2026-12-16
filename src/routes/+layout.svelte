<script lang="ts">
    import './layout.css'
    import type { LayoutProps } from './$types'

    let { children }: LayoutProps = $props()
</script>

<div class="min-h-screen font-sans bg-black text-white">
    {@render children()}
</div>
