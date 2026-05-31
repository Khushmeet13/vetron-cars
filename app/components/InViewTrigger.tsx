'use client';
import { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import type { CSSProperties, ReactNode } from 'react';

type InViewTriggerProps = {
  children: ReactNode;
  onVisible: () => void;
  className?: string;
  style?: CSSProperties;
};

export default function InViewTrigger({ children, onVisible, className, style }: InViewTriggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });

  useEffect(() => {
    if (isInView) onVisible();
  }, [isInView, onVisible]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
