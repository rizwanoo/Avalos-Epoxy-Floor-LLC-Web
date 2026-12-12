interface AvalosLogoProps {
  tone?: 'light' | 'dark';
  size?: 'nav' | 'footer';
}

export function AvalosLogo({ tone = 'dark', size = 'nav' }: AvalosLogoProps) {
  const isLight = tone === 'light';
  const primaryText = isLight ? 'text-white' : 'text-[#0D1520]';
  const subText = isLight ? 'text-[#E5C17B]' : 'text-[#2459A6]';
  const iconSize =
    size === 'footer'
      ? 'w-16 h-16 md:w-20 md:h-20'
      : 'w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14';
  const titleSize =
    size === 'footer'
      ? 'text-3xl md:text-5xl tracking-[-0.03em]'
      : 'text-xl sm:text-2xl md:text-[1.65rem] tracking-[-0.03em]';
  const subSize =
    size === 'footer'
      ? 'text-xs md:text-sm tracking-[0.3em]'
      : 'text-[10px] md:text-[11px] tracking-[0.26em]';

  return (
    <span className="inline-flex items-center gap-3.5 md:gap-4 shrink-0 whitespace-nowrap select-none group">
      <svg
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0 drop-shadow-[0_8px_18px_rgba(13,21,32,0.22)] transition-transform duration-300 group-hover:scale-[1.03]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="avBg" x1="0" y1="0" x2="128" y2="128" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#162436' : '#0D1520'} />
            <stop offset="100%" stopColor={isLight ? '#243952' : '#1E2D40'} />
          </linearGradient>
          <linearGradient id="avCobalt" x1="40" y1="30" x2="88" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#2459A6" />
          </linearGradient>
          <linearGradient id="avGold" x1="22" y1="98" x2="106" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4B87A" />
            <stop offset="50%" stopColor="#F1DCAA" />
            <stop offset="100%" stopColor="#B97953" />
          </linearGradient>
        </defs>
        <rect
          width="128"
          height="128"
          rx="28"
          fill="url(#avBg)"
        />
        <rect
          x="3"
          y="3"
          width="122"
          height="122"
          rx="25"
          stroke={isLight ? '#E5C17B' : '#2459A6'}
          strokeOpacity="0.45"
          strokeWidth="2.5"
        />
        <path
          d="M26 94L57 24H71L102 94H84.5L64 44.5L43.5 94H26Z"
          fill="#FFFFFF"
        />
        <path
          d="M46 74L64 31L82 74H69.5L64 59.5L58.5 74H46Z"
          fill="url(#avCobalt)"
        />
        <path d="M22 103L34 95H94L106 103H22Z" fill="url(#avGold)" />
      </svg>
      <span className="inline-flex flex-col leading-none">
        <span className={`font-display font-black uppercase ${titleSize} ${primaryText}`}>
          AVALOS
        </span>
        <span className={`font-sans font-extrabold uppercase mt-1 ${subSize} ${subText}`}>
          EPOXY FLOOR
        </span>
      </span>
    </span>
  );
}
