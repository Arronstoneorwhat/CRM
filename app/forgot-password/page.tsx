'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { z } from 'zod';
import Link from 'next/link';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

const forgotSchema = z.object({
  email: z.string().email('Enter a valid email address')
});

type ForgotFormValues = z.infer<typeof forgotSchema>;

export default function ForgotPasswordPage() {
  const supabase = useSupabaseClient();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ForgotFormValues>({ resolver: zodResolver(forgotSchema) });

  async function onSubmit(values: ForgotFormValues) {
    setLoading(true);
    setError('');
    setMessage('');

    const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
      redirectTo: `${window.location.origin}/login`
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage('If this email exists, password reset instructions have been sent.');
    }

    setLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 sm:px-10">
      <div className="w-full max-w-lg overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/90 p-8 shadow-card backdrop-blur-xl">
        <div className="space-y-5">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-brand-300">Password recovery</p>
            <h1 className="mt-4 text-3xl font-semibold text-white">Reset your access securely</h1>
            <p className="mt-2 text-sm text-slate-400">Enter your corporate email to receive a secure reset link from Supabase.</p>
          </div>
          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Corporate email</label>
              <Input type="email" placeholder="employee@company.com" {...register('email')} />
              {errors.email && <p className="mt-2 text-sm text-rose-400">{errors.email.message}</p>}
            </div>
            {message && <p className="rounded-3xl bg-emerald-500/10 p-3 text-sm text-emerald-200">{message}</p>}
            {error && <p className="rounded-3xl bg-rose-500/10 p-3 text-sm text-rose-200">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Sending reset link...' : 'Request reset link'}
            </Button>
          </form>
          <p className="text-sm text-slate-400">
            Remembered your password?{' '}
            <Link href="/login" className="text-brand-300 hover:text-brand-200">
              Return to login
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
