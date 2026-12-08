import Link from 'next/link';
import './globals.css';

export default function RootNotFound() {
  return (
    <html lang="ar" dir="rtl">
      <body className="flex min-h-screen items-center justify-center bg-surface-ivory px-4 text-ink antialiased">
        <main className="w-full max-w-lg rounded-3xl border border-navy/20 bg-white p-8 text-center shadow-sm sm:p-12">
          <p className="font-mono text-sm font-bold tracking-[0.2em] text-gold">
            404
          </p>
          <h1 className="mt-3 text-2xl font-extrabold text-navy sm:text-3xl">
            الصفحة غير موجودة | Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">
            إسلام لأعمال البورسلين — Eslamóvić Porcelain Installation
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/ar"
              className="rounded-xl border border-navy bg-navy px-6 py-3 text-sm font-bold text-surface-ivory transition-colors hover:bg-navy-deep"
            >
              الرئيسية (عربي)
            </Link>
            <Link
              href="/en"
              className="rounded-xl border border-navy/25 bg-surface-ivory px-6 py-3 text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
            >
              Home (English)
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
