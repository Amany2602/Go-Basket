import Link from "next/link";
import { BUSINESS_CONFIG } from "@/config/business";

interface LogoProps {
  compact?: boolean;
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-1.5 sm:gap-2 focus-visible:rounded-lg"
      aria-label={`${BUSINESS_CONFIG.brandName} — Go to homepage`}
    >
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#087A58] transition-transform duration-200 group-hover:scale-[1.04] sm:h-9 sm:w-9">
        <svg
          aria-hidden="true"
          viewBox="0 0 40 40"
          className="h-5 w-5 sm:h-6 sm:w-6"
          fill="none"
        >
          <path
            d="M12.5 16L16.2 9.2C16.6 8.5 17.5 8.2 18.2 8.6C18.9 9 19.2 9.9 18.8 10.6L15.9 16H24.1L21.2 10.6C20.8 9.9 21.1 9 21.8 8.6C22.5 8.2 23.4 8.5 23.8 9.2L27.5 16H31.5C32.6 16 33.5 16.9 33.5 18C33.5 19 32.8 19.8 31.8 20L29.8 29.2C29.4 31 27.8 32.2 26 32.2H14C12.2 32.2 10.6 31 10.2 29.2L8.2 20C7.2 19.8 6.5 19 6.5 18C6.5 16.9 7.4 16 8.5 16H12.5Z"
            fill="#FFFFFF"
          />
          <circle cx="30" cy="10.5" r="4" fill="#A6F45B" />
          <path
            d="M15.8 22.5V27M20 22.5V27M24.2 22.5V27"
            stroke="#087A58"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="font-display whitespace-nowrap text-lg font-bold tracking-tight text-[#151515] sm:text-2xl">
          {BUSINESS_CONFIG.brandName}
        </span>
      )}
    </Link>
  );
}
