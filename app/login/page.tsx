'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSupabaseClient, useSession } from '@supabase/auth-helpers-react';
import { z } from 'zod';
import Link from 'next/link';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

const loginSchema = z.object({
  identifier: z.string().min(3, 'Enter email or employee ID'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  remember: z.boolean().optional()
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const supabase = useSupabaseClient();
  const session = useSession();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema), defaultValues: { remember: true } });

  if (session) {
    router.push('/dashboard');
  }

  async function onSubmit(values: LoginFormValues) {
    setLoading(true);
    setError('');

    const { data, error } = await supabase.auth.signInWithPassword({
      email: values.identifier.includes('@') ? values.identifier : `${values.identifier}@company.local`,
      password: values.password
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    if (data.session) {
      router.push('/dashboard');
    }

    setLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 sm:px-10">
      <div className="w-full max-w-xl overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/90 p-8 shadow-card backdrop-blur-xl">
        <div className="space-y-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-brand-300">Employee login</p>
            <h1 className="mt-4 text-3xl font-semibold text-white">Sign in to access CRM</h1>
            <p className="mt-2 text-sm text-slate-400">Secure employee access for telecallers, managers, and loan operations.</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Email or Employee ID</label>
              <Input type="text" placeholder="rahul@company.com or EMP-1024" {...register('identifier')} />
              {errors.identifier && <p className="mt-2 text-sm text-rose-400">{errors.identifier.message}</p>}
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Password</label>
              <Input type="password" placeholder="Enter password" {...register('password')} />
              {errors.password && <p className="mt-2 text-sm text-rose-400">{errors.password.message}</p>}
            </div>
            <div className="flex items-center justify-between text-sm text-slate-400">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-brand-500 focus:ring-brand-400" {...register('remember')} defaultChecked />
                Remember me
              </label>
              <Link href="/forgot-password" className="font-medium text-brand-300 hover:text-brand-200">Forgot password?</Link>
            </div>

            {error ? <p className="rounded-3xl bg-rose-500/10 p-3 text-sm text-rose-200">{error}</p> : null}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in securely'}
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}
