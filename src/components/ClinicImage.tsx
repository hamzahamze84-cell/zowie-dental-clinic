import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function ClinicImage({ src, alt, title, className = '' }: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-slate-50 to-sky-50 border border-slate-200 p-8 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center mb-3">
          <ShieldCheck className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        <p className="text-xs text-slate-500 mt-1">Zowie Dental Clinic · Addisu Gebeya</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
