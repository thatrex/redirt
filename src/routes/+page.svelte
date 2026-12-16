<script lang="ts">
    import { onMount } from 'svelte'
    import type { PageProps } from './$types'
    import { copy, wait } from '#lib'

    let { data }: PageProps = $props()
    let { action, nexturl, delay } = $derived(data)

    onMount(async () => {
        await wait(delay * 1000)
        switch (action) {
            case 'client-w-history-a':
                location.href = nexturl
                break
            case 'client-w-history-b':
                location.assign(nexturl)
                break
            case 'client-wo-history':
                location.replace(nexturl)
                break
        }
    })
</script>

<h2>URL Params Example</h2>

<button
    onclick={() => {
        copy(
            `${window.location.host}?loop=0&delay=3&position=0&steps=server,client-wo-history,server,client-w-history-a,client-w-history-b`,
        )
    }}
>
    Copy Link
</button>

<textarea readonly>
?loop=0
&delay=3 // seconds between redirects
&position=0
&steps=server,client-wo-history,client-w-history-a,client-w-history-b
</textarea>

<h2>Client Side Redirect Types</h2>

<textarea readonly>
location.href = url   // redirect w/  histroy A
location.assign(url)  // redirect w/  histroy B
location.replace(url) // redirect w/o histroy
</textarea>

<!-- 
<h1>Data</h1>

<textarea readonly>
{JSON.stringify(data, null, 4)
        .replace(/([\}\{\"\,])/g, '')
        .split('\n')
        .map((l) => l.trim())
        .join('\n')
        .trim()}
</textarea>
-->
