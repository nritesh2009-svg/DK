import {
  Cross,
  Feather,
  HeartPulse,
  Smile,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import type {ClinicService} from '../data/clinicData';
import {HygieneShieldIcon, ScreeningScanIcon} from './MotionIcons';

interface ServiceIconProps {
  iconKey: ClinicService['iconKey'];
  size?: 'sm' | 'md' | 'lg';
}

export function ServiceIcon({iconKey, size = 'md'}: ServiceIconProps) {
  const dimension =
    size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-16 w-16' : 'h-14 w-14';
  const iconSize = size === 'sm' ? 18 : size === 'lg' ? 28 : 24;

  const iconProps = {
    size: iconSize,
    strokeWidth: 1.5,
    className: 'text-[#17544F]',
  };

  let icon = <Feather {...iconProps} />;
  switch (iconKey) {
    case 'feather':
      icon = <Feather {...iconProps} />;
      break;
    case 'sparkle':
      icon = <Sparkles {...iconProps} />;
      break;
    case 'smile':
      icon = <Smile {...iconProps} />;
      break;
    case 'cross':
      icon = <Cross {...iconProps} />;
      break;
    case 'scan':
      icon = <ScreeningScanIcon size={iconSize + 2} className="text-[#17544F]" />;
      break;
    case 'shield':
      icon = <HygieneShieldIcon size={iconSize + 2} className="text-[#17544F]" />;
      break;
    case 'heart':
      icon = <HeartPulse {...iconProps} />;
      break;
    case 'stethoscope':
      icon = <Stethoscope {...iconProps} />;
      break;
  }

  return (
    <div
      className={`${dimension} flex items-center justify-center rounded-full bg-[#E5F1EE] transition-transform duration-300 ease-out group-hover:scale-105`}
      aria-hidden="true"
    >
      {icon}
    </div>
  );
}
