import React, { useRef } from 'react';
import { useEffects } from '../context/EffectsContext';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.25,
}) => {
  const { effectsEnabled, prefersReducedMotion, isTouchDevice } = useEffects();
  const ref = useRef<HTMLDivElement | null>(null);

  const canMagnet = effectsEnabled && !prefersReducedMotion && !isTouchDevice;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canMagnet || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block transition-transform duration-300 ease-out ${className}`}
    >
      {children}
    </div>
  );
};
