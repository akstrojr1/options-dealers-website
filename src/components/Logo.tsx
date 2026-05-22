import Image from 'next/image';

interface LogoProps {
  variant?: 'dark' | 'overlay' | 'light';
}

export default function Logo({ variant = 'dark' }: LogoProps) {
  const textColor = variant === 'dark' ? 'text-[var(--od-black)]' : 'text-white';

  return (
    <div className="flex items-center gap-3 select-none">
      <Image
        src="/images/logo.webp"
        alt="Options Dealers"
        width={120}
        height={40}
        className="h-10 w-auto"
        priority
      />

      {/* Vertical divider — hidden on mobile */}
      <div className="hidden sm:block h-8 w-px bg-[var(--od-red)] opacity-40" />

      {/* Text lockup — hidden on mobile */}
      <div className="hidden sm:flex flex-col leading-none gap-0.5">
        <span
          className={`text-sm font-bold tracking-[0.22em] uppercase ${textColor}`}
          style={{ fontFamily: 'var(--font-logo), serif' }}
        >
          OPTIONS
        </span>
        <span
          className="text-[11px] font-normal tracking-[0.22em] uppercase text-[var(--od-red)]"
          style={{ fontFamily: 'var(--font-logo), serif' }}
        >
          DEALERS
        </span>
      </div>
    </div>
  );
}
