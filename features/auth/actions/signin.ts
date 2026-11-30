'use server';
import { signIn } from '@/lib/auth';
import { signinSchema, signinInput } from '@/features/auth/auth.schema';
import { AuthError } from 'next-auth';
import { signInLimiter, } from '@/lib/rate-limit';
import { getClientIp } from '@/lib/get-ip';

export const credentialSignInAction = async (values: signinInput) => {
  const parsed = signinSchema.safeParse(values);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  try {
    const ip = await getClientIp()
    const { success, reset, reason } = await signInLimiter.limit(ip);
    if (reason === 'timeout') {
      return { error: 'Service unavailable. Please check your connection.' }
    }
    if (!success) {
      const seconds = Math.max(1, Math.ceil((reset - Date.now()) / 1000))
      return { error: `Too many attempts. Try again in ${seconds}s.` };
    }
  } catch (error) {
    console.error(error)
    return { error: 'Service unavailable. Please check your connection.' }
  }
  try {
    await signIn('credentials', { ...parsed.data, redirect: false });
    return { success: 'SignIn Successfully' };
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: 'invalid credential' };
    }
    return { error: 'Sin in error please try again!' };
  }
};