import { updateTag } from "next/cache";
import { TAGS } from '@/lib/cache-tag'
export function revalidateStore() {
    updateTag(TAGS.stores);
}
export function revalidateUser() {
    updateTag(TAGS.users);
    updateTag(TAGS.stores)
}
export function revalidateMenu() {
    updateTag(TAGS.menus);
    updateTag(TAGS.stores)
}
export function revalidateCategory() {
    updateTag(TAGS.categories);
    updateTag(TAGS.stores)
    updateTag(TAGS.menus);
}