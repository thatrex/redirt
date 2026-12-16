import z from 'zod'
import type { PageServerLoad } from './$types'
import { redirect } from '@sveltejs/kit'
import { wait } from '#lib'

const strnum = z.string().regex(z.regexes.number).transform(Number)
const stepop = z.enum([
    'server',
    'client-wo-history',
    'client-w-history-a',
    'client-w-history-b',
])

const schema = z.object({
    loop: strnum.catch(0),
    delay: strnum.catch(3),
    position: strnum.catch(0),
    steps: z
        .string()
        .transform((s) => s.split(','))
        .pipe(stepop.array())
        .catch([]),
})

export const load = (async ({ url }) => {
    const params = schema.parse(Object.fromEntries(url.searchParams))
    const { delay, loop, position, steps } = params
    const action = steps[position] ?? ''

    let pos = position + 1
    if (loop && pos >= steps.length) pos = 0

    const next = {
        ...params,
        ...{ id: crypto.randomUUID().split('-').at(0), position: pos },
    }

    const nexturlparams = new URLSearchParams(
        Object.entries(next).map(([k, v]) => [k, String(v)]),
    ).toString()
    const nexturl = decodeURIComponent(`\?${nexturlparams}`)

    if (action === 'server') {
        await wait(delay * 1000)
        throw redirect(302, nexturl)
    }

    return { nexturl, action, ...next }
}) satisfies PageServerLoad
