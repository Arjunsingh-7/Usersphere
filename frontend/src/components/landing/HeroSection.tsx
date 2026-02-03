import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* New feature banner */}
        <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 text-violet-700 px-4 py-1.5 text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
          New
          <span className="text-violet-600">We&apos;ve just released a new feature</span>
          <span className="text-violet-400">→</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight tracking-tight mb-6">
          Boost Your{' '}
          <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
            Productivity{' '}
          </span>
          & <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
            {' '}Simplify{' '}
          </span>
          Your Life
        </h1>

        {/* Sub-headline */}
        <p className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          We&apos;re here to simplify the intricacies of your life, providing a user-friendly platform
          that not only manages your tasks effortlessly but also enhances your overall efficiency.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-violet-600 text-white font-semibold hover:bg-violet-700 transition shadow-lg shadow-violet-200"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
