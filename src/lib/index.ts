export const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min
export const wait = async (ms: number) => await new Promise((res) => setTimeout(res, ms))