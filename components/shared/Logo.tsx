import Image from 'next/image';
import Link from 'next/link';

interface LogoProps {
  size?: number;
  className?: string;
}

export function Logo({ size = 40, className = '' }: LogoProps) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <Image
        src="/logo.png"
        alt="QuantRex"
        width={size}
        height={size}
        className="drop-shadow-[0_0_15px_rgba(0,212,212,0.3)]"
      />
      <span className="text-xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
        QuantRex
      </span>
    </Link>
  );
}
