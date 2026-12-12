import { useState } from 'react';
import { Layers } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  priority?: boolean;
  caption?: string;
  sourceLabel?: string;
  captionTone?: 'dark' | 'light';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[16/9]',
  priority = false,
  caption,
  sourceLabel,
  captionTone = 'dark',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#293746] ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover block ${imgClassName}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#293746] via-[#344658] to-[#2459A6] text-white">
            <Layers className="w-8 h-8 text-[#D4B87A] mb-3" aria-hidden="true" />
            <p className="font-display font-bold text-lg tracking-tight">{alt}</p>
          </div>
        )}
      </div>

      {(caption || sourceLabel) && (
        <figcaption
          className={`mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs leading-relaxed ${
            captionTone === 'light' ? 'text-[#BBC4CE]' : 'text-[#75818E]'
          }`}
        >
          {caption && <span className="max-w-2xl">{caption}</span>}
          {sourceLabel && (
            <span className="font-semibold tracking-wide uppercase text-[11px] opacity-85 shrink-0">
              {sourceLabel}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
