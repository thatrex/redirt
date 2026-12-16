<script lang="ts">
    import { onMount } from 'svelte'
    import type { PageProps } from './$types'
    import { wait } from '#lib'

    /*
    ## Client Side Redirects
	location.replace // redirect w/o histroy
	location.assign  // redirect w/ histroy A
	location.href    // redirect w/ histroy B

    ## URL Params
    ?loop=0
    &delay=4 // seconds between redirects
    &position=0
    &steps=server,client-wo-history,client-w-history-a,client-w-history-b
    */

    let { data }: PageProps = $props()
    let { action, nexturl, delay } = $derived(data)

    onMount(async () => {
        await wait(delay * 1000)
        switch (action) {
            case 'client-wo-history':
                location.replace(nexturl)
                break
            case 'client-w-history-a':
                location.assign(nexturl)
                break
            case 'client-w-history-b':
                location.href = nexturl
                break
        }
    })
</script>


<h1>URL Params Example</h1>

<textarea readonly class="w-full field-sizing-content">
    ?loop=0
    &delay=4 // seconds between redirects
    &position=0
    &steps=server,client-wo-history,client-w-history-a,client-w-history-b
</textarea>

<h1>Data</h1>
<textarea readonly class="font-mono w-full field-sizing-content">
{JSON.stringify(data, null, 4)}
</textarea>
