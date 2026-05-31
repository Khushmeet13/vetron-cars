'use client';
import { m } from 'framer-motion';
import type { CSSProperties, ReactNode } from 'react';
import { MOTION_DURATION, MOTION_EASE, revealVariants, type RevealVariant } from './motion';

type RevealProps = {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className,
  style,
}: RevealProps) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08, margin: '0px 0px -60px 0px' }}
      transition={{ duration: MOTION_DURATION, ease: MOTION_EASE, delay }}
      variants={revealVariants[variant]}
      className={className}
      style={style}
    >
      {children}
    </m.div>
  );
}
