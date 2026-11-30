import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
      username: string
      storeId: string | null
      tokenVersion: number
    } & DefaultSession["user"];
  }

  interface User {
    username: string
    role: string;
    storeId: string | null
    tokenVersion: number
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    username: string
    role: string;
    storeId: string | null;
    tokenVersion: number
  }
}