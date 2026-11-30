import NextAuth from 'next-auth';
import { PrismaAdapter } from '@auth/prisma-adapter';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { signinSchema } from '@/features/auth/auth.schema';
import authConfig from '@/auth.config';
const DUMMY_HASH = '$2a$10$BFTUTw6nk6yHE8chf5GrReihBtuMv2kHq0XQqTZvABKZpzgAEby2u';
export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  debug: process.env.NODE_ENV === 'development',
  session: {
    strategy: 'jwt',
    maxAge: 8 * 60 * 60,
    updateAge: 60 * 60,
  },
  providers: [
    ...authConfig.providers,
    Credentials({
      credentials: {
        username: {
          label: 'Username',
          type: 'text',
        },
        password: {
          label: 'Password',
          type: 'password',
        },
      },
      async authorize(credentials) {
        const validated = signinSchema.safeParse(credentials);
        if (!validated.success) {
          return null;
        }
        const { username, password } = validated.data
        const user = await prisma.user.findUnique({
          where: {
            username: username,
          },
          select: {
            id: true,
            username: true,
            password: true,
            disabled: true,
            role: true,
            storeId: true,
            tokenVersion: true,
            store: { select: { isActive: true } },
          }
        })
        if (!user || user.disabled) return null
        if (user.role === 'ADMIN' && (!user.storeId || !user.store?.isActive)) return null
        const isValid = await bcrypt.compare(
          password,
          user?.password ?? DUMMY_HASH
        );
        if (!isValid) return null
        return {
          id: user.id,
          username: user.username,
          storeId: user.storeId,
          role: user.role,
          tokenVersion: user.tokenVersion
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.username = user.username;
        token.storeId = user.storeId
        token.tokenVersion = user.tokenVersion
      }
      return token;
    },
    async session({ token, session }) {
      if (token.sub && session.user) {
        session.user.id = token.sub;
        session.user.username = token.username as string;
        session.user.storeId = token.storeId as string | null;
        session.user.role = token.role as string;
        session.user.tokenVersion = (token.tokenVersion as number | undefined) ?? 0
      }
      return session;
    },
  },
});