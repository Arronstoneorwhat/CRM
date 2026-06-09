import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-slate-100">
      <div className="max-w-xl rounded-[32px] border border-white/10 bg-slate-900/90 p-10 text-center shadow-card">
        <p className="text-sm uppercase tracking-[0.32em] text-brand-300">Page not found</p>
        <h1 className="mt-6 text-5xl font-semibold text-white">404</h1>
        <p className="mt-4 text-base leading-8 text-slate-400">The CRM page you are looking for does not exist or your session has expired.</p>
        <Link href="/login" className="mt-8 inline-flex rounded-2xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-400">
          Return to login
        </Link>
      </div>
    </main>
  );
}
