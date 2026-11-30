export { cn } from "cn"
import { cacheLife } from "next/cache";
// lib/utils.ts
export async function getCurrentYear() {
    'use cache'
    cacheLife('days')
    return new Date().getFullYear();
}