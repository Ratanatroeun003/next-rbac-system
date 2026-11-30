import { signOut } from "@/lib/auth";
import { NextRequest } from "next/server";
export async function GET(req: NextRequest) {
    const reason = req.nextUrl.searchParams.get('reason') ?? 'unauthorized'
    await signOut({ redirectTo: `/sign-in?reason=${reason}` })
}