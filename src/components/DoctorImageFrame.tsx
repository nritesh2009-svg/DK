import {useState} from 'react';
import {Stethoscope} from 'lucide-react';
import {CLINIC_INFO} from '../data/clinicData';

interface DoctorImageFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  objectPositionClass?: string;
  caption?: string;
  fallbackLabel?: string;
  priority?: boolean;
  className?: string;
  scaleClass?: string;
}

export function DoctorImageFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  objectPositionClass = 'object-center',
  caption,
  fallbackLabel = CLINIC_INFO.doctorName,
  priority = false,
  className = '',
  scaleClass = '',
}: DoctorImageFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`hover-zoom-media relative flex flex-col overflow-hidden rounded-2xl border border-[#E3E7E4] bg-[#EBF2F0] ${className}`}>
      <div className={`relative w-full flex-1 min-h-0 overflow-hidden ${aspectClass}`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover ${objectPositionClass} ${scaleClass} transition-transform duration-500 ease-out`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E5F1EE] via-[#F2F6F5] to-[#E9E4DA] p-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/80 text-[#17544F] shadow-sm">
              <Stethoscope size={24} strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-serif text-lg font-medium text-[#172121]">{fallbackLabel}</p>
              <p className="mt-1 text-xs text-[#485656]">{CLINIC_INFO.shortName}, Gorakhpur</p>
            </div>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="shrink-0 border-t border-[#E3E7E4] bg-white px-4 py-3 text-xs text-[#485656]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
