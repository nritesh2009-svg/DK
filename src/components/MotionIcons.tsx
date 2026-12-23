/**
 * Crisp Lottie-style vector micro-motion icons for clinical trust markers:
 * - ScreeningScanIcon: precision reticle + vertical optical scan-line + soft ring pulse
 * - HygieneShieldIcon: clinical shield + stroke-draw checkmark + corner sparkle twinkle
 * - TrustStarsPulse: staggered gentle luminance/scale shimmer across 5 rating stars
 *
 * All animations are pure GPU transform/opacity/stroke-dashoffset and stop cleanly
 * under @media (prefers-reduced-motion: reduce).
 */

interface VectorIconProps {
  size?: number;
  className?: string;
}

export function ScreeningScanIcon({size = 24, className = 'text-[#17544F]'}: VectorIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={`motion-scan-icon ${className}`}
      aria-hidden="true"
    >
      {/* Subtle pulsing outer optical halo */}
      <circle
        cx="14"
        cy="14"
        r="10.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.35"
        className="scan-halo"
      />
      {/* Viewfinder precision corners */}
      <path
        d="M5 10V7.5C5 6.12 6.12 5 7.5 5H10M18 5H20.5C21.88 5 23 6.12 23 7.5V10M23 18V20.5C23 21.88 21.88 23 20.5 23H18M10 23H7.5C6.12 23 5 21.88 5 20.5V18"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central screening ring */}
      <circle
        cx="14"
        cy="14"
        r="4.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeOpacity="0.9"
      />
      {/* Subtle center reticle dot */}
      <circle cx="14" cy="14" r="1.2" fill="currentColor" className="scan-dot" />
      {/* Animated vertical scan-line sweep (GPU transform translate3d) */}
      <line
        x1="7.5"
        y1="14"
        x2="20.5"
        y2="14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="scan-beam"
      />
    </svg>
  );
}

export function HygieneShieldIcon({size = 22, className = 'text-[#17544F]'}: VectorIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={`motion-shield-icon ${className}`}
      aria-hidden="true"
    >
      {/* Shield outline */}
      <path
        d="M14 3.5L6.5 6.6V13.2C6.5 18.2 9.7 22.6 14 24.5C18.3 22.6 21.5 18.2 21.5 13.2V6.6L14 3.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shield-outline"
      />
      {/* Stroke-drawn sterile verification check */}
      <path
        d="M10.2 14.1L12.8 16.7L18 11.3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shield-check"
      />
      {/* Delicate corner hygiene sparkle */}
      <path
        d="M22.5 5V8.4M20.8 6.7H24.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="shield-spark"
      />
    </svg>
  );
}

interface TrustStarsPulseProps {
  size?: number;
  colorClass?: string;
  label?: string;
}

export function TrustStarsPulse({
  size = 14,
  colorClass = 'text-[#F4C465]',
  label = '4.9 out of 5 stars',
}: TrustStarsPulseProps) {
  return (
    <span
      className={`trust-stars-pulse inline-flex items-center gap-0.5 ${colorClass}`}
      aria-label={label}
    >
      {[0, 1, 2, 3, 4].map((index) => (
        <svg
          key={index}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          className="trust-star-item"
          style={{animationDelay: `${index * 120}ms`}}
          aria-hidden="true"
        >
          <path d="M12 2.2l2.92 6.06 6.68.93-4.86 4.68 1.18 6.63L12 17.34l-5.92 3.16 1.18-6.63-4.86-4.68 6.68-.93L12 2.2z" />
        </svg>
      ))}
    </span>
  );
}
