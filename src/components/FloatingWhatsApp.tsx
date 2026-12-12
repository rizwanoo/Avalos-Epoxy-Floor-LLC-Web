import { OFFICIAL_LINKS } from '../data/brandData';

export function FloatingWhatsApp() {
  return (
    <a
      href={OFFICIAL_LINKS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Epoxy Avalos on WhatsApp for a free floor quote"
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group inline-flex items-center gap-3 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white p-3.5 sm:px-5 sm:py-3.5 shadow-[0_18px_40px_-10px_rgba(22,163,74,0.65)] transition-all duration-200 hover:-translate-y-1 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
    >
      {/* Official WhatsApp Glyph */}
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        className="w-7 h-7 shrink-0"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.614 4.651 1.781 6.678L2.56 29.54l7.018-1.84a13.28 13.28 0 0 0 6.426 1.644h.005c7.36 0 13.324-5.973 13.324-13.34 0-3.562-1.387-6.912-3.904-9.431a13.247 13.247 0 0 0-9.425-3.906zm7.756 18.882c-.326.92-1.915 1.756-2.648 1.864-.675.1-1.531.142-2.473-.158-.57-.182-1.302-.426-2.24-.83-3.94-1.7-6.513-5.673-6.71-5.936-.195-.263-1.6-2.13-1.6-4.062 0-1.933 1.011-2.884 1.37-3.277.36-.393.784-.492 1.045-.492.26 0 .522.003.75.014.24.012.563-.092.88.672.326.786 1.11 2.712 1.207 2.909.098.197.163.427.033.689-.13.262-.196.426-.392.656-.196.23-.412.514-.588.69-.195.195-.398.406-.17.798.227.392 1.012 1.67 2.172 2.705 1.493 1.33 2.752 1.743 3.144 1.94.392.196.62.163.848-.098.229-.262.978-1.143 1.24-1.536.26-.393.522-.327.88-.196.36.131 2.285 1.078 2.677 1.275.392.196.654.294.752.458.097.164.097.95-.229 1.87z" />
      </svg>

      <span className="hidden sm:flex flex-col leading-tight text-left pr-1">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-100">
          Epoxy Avalos
        </span>
        <span className="text-sm font-extrabold uppercase tracking-wide whitespace-nowrap">
          Free Quote on WhatsApp
        </span>
      </span>
    </a>
  );
}
