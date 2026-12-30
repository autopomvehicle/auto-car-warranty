import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectClassName: string;
  priority?: boolean;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  width,
  height,
  aspectClassName,
  priority = false,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative w-full overflow-hidden rounded-lg bg-slate-200 ${aspectClassName}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${className}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center text-slate-600"
          role="img"
          aria-label={alt}
        >
          <ShieldCheck className="mb-2 h-7 w-7 text-slate-400" strokeWidth={1.5} />
          <span className="max-w-[26ch] text-xs font-medium leading-relaxed">{alt}</span>
        </div>
      )}
    </div>
  );
}
