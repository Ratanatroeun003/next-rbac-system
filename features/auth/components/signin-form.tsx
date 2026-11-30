'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Field,
  FieldGroup,
  FieldSet,
  FieldLabel,
  FieldError,
} from '@/components/ui/field';
import { signinSchema, type signinInput } from '../auth.schema';
import { credentialSignInAction } from '../actions/signin';
import { Separator } from '@/components/ui/separator';
const DEFAULT_DESTINATION = '/dashboard';
function getSafeDestination(url?: string) {
  if (!url) return DEFAULT_DESTINATION;
  if (
    !url.startsWith('/') ||
    url.startsWith('//') ||
    url.includes('\\') ||
    url.startsWith('/sign-in')
  ) {
    return DEFAULT_DESTINATION;
  }
  return url;
}

export default function SignInForm({ callbackUrl }: { callbackUrl?: string }) {
  const destination = getSafeDestination(callbackUrl);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const [isLoading, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<signinInput>({
    resolver: zodResolver(signinSchema),
  });
  const onSubmit = (data: signinInput) => {
    startTransition(async () => {
      try {
        const { error, success } = await credentialSignInAction(data);
        if (error) {
          toast.error(error);
          return;
        }
        if (success) {
          toast.success(success);
          router.replace(destination);
          router.refresh();
        }
      } catch (err) {
        toast.error('Something went wrong. Please check your connection.');
        console.error(err);
      }
    });
  };

  return (
    <div className="rounded-md border bg-card p-6 sm:p-8">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <FieldSet disabled={isLoading}>
          <FieldGroup className="space-y-5">
            <Field>
              <FieldLabel
                htmlFor="username"
                className="mb-2 text-sm font-semibold"
              >
                Username
              </FieldLabel>
              <Input
                id="username"
                placeholder="Enter your username"
                autoComplete="username"
                aria-invalid={!!errors.username}
                spellCheck={false}
                autoCapitalize="none"
                {...register('username')}
                className="h-11 rounded-md"
              />
              <FieldError>{errors.username?.message}</FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="password" className="text-sm font-semibold">
                Password
              </FieldLabel>
              <div className="relative">
                <Input
                  id="password"
                  autoComplete="current-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  aria-invalid={!!errors.password}
                  {...register('password')}
                  className="h-11 pr-11 rounded-md"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={showPassword ? 'Hide Password' : 'Show Password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-1 my-auto"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <FieldError>{errors.password?.message}</FieldError>
            </Field>
          </FieldGroup>
        </FieldSet>
        <Separator className="my-6" />
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 cursor-pointer"
        >
          {isLoading ? (
            <>Signing in...</>
          ) : (
            <>
              <LogIn /> Sign in
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
