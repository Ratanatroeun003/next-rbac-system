import { headers } from "next/headers";

export async function getClientIp() {
    const h = await headers()
    return h.get('cf-connecting-ip') ?? //cloudflare
        h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? //vercel
        h.get('x-real-ip') ??  //nginx
        '127.0.0.1' //local
}