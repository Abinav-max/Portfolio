import React, { useLayoutEffect, useRef, useCallback, useEffect } from 'react';
import './ScrollStack.css';

export interface ScrollStackItemProps {
  children: React.ReactNode;
  itemClassName?: string;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({
  children,
  itemClassName = '',
}) => (
  <div className={`scroll-stack-card ${itemClassName}`.trim()}>{children}</div>
);

export interface ScrollStackProps {
  children: React.ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: string;
  baseScale?: number;
  scaleDuration?: number;
  rotationAmount?: number;
  blurAmount?: number;
  useWindowScroll?: boolean;
  onStackComplete?: () => void;
}

const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = '',
  itemDistance = 420,
  itemScale = 0.04,
  itemStackDistance = 32,
  stackPosition = '13vh',
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const tickingRef = useRef(false);

  const parseStackPosition = useCallback(() => {
    if (typeof window === 'undefined') return 100;
    if (typeof stackPosition === 'string' && stackPosition.endsWith('vh')) {
      const vh = parseFloat(stackPosition);
      return (window.innerHeight * vh) / 100;
    }
    if (typeof stackPosition === 'string' && stackPosition.endsWith('%')) {
      const pct = parseFloat(stackPosition);
      return (window.innerHeight * pct) / 100;
    }
    return parseFloat(stackPosition as string) || 100;
  }, [stackPosition]);

  const updateStackEffects = useCallback(() => {
    try {
      const cards = cardsRef.current;
      if (!cards || !cards.length) return;

      const windowH = window.innerHeight;

      cards.forEach((card, index) => {
        if (!card) return;

        let stackDepth = 0;

        for (let j = index + 1; j < cards.length; j++) {
          const nextCard = cards[j];
          if (!nextCard) continue;

          const nextRect = nextCard.getBoundingClientRect();
          const nextStickyTop = parseFloat(nextCard.dataset.stickyTop || '124');

          // Smooth decelerating interpolation curve as incoming card approaches stopping area
          const travelDistance = windowH - nextStickyTop;
          if (travelDistance > 0) {
            const rawProgress = Math.max(0, Math.min(1, (windowH - nextRect.top) / travelDistance));
            // Quad ease-out for silky deceleration into the stopping zone
            const easeOutProgress = 1 - (1 - rawProgress) * (1 - rawProgress);
            stackDepth += easeOutProgress;
          }
        }

        // Calculate scale and atmospheric dimming
        const scale = Math.max(0.82, 1 - stackDepth * itemScale);
        const brightness = Math.max(0.68, 1 - stackDepth * 0.13);
        const shadowBlur = 24 + stackDepth * 20;
        const shadowOpacity = 0.5 + Math.min(0.4, stackDepth * 0.15);

        card.style.transform = `scale(${scale})`;
        card.style.filter = `brightness(${brightness})`;
        card.style.boxShadow = `0 15px ${shadowBlur}px rgba(0, 0, 0, ${shadowOpacity})`;
      });
    } finally {
      tickingRef.current = false;
    }
  }, [itemScale]);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const cards = Array.from(
      scroller.querySelectorAll('.scroll-stack-card')
    ) as HTMLElement[];

    cardsRef.current = cards;

    const baseTopPx = parseStackPosition();

    cards.forEach((card, i) => {
      const cardStickyTop = baseTopPx + i * itemStackDistance;
      card.dataset.stickyTop = `${cardStickyTop}`;
      card.style.zIndex = `${i + 1}`;
      card.style.position = 'sticky';
      card.style.top = `${cardStickyTop}px`;
      card.style.marginBottom = `${itemDistance}px`;
    });

    const onScroll = () => {
      if (!tickingRef.current) {
        requestAnimationFrame(updateStackEffects);
        tickingRef.current = true;
      }
    };

    const onResize = () => {
      const newBaseTop = parseStackPosition();
      cards.forEach((card, i) => {
        const cardStickyTop = newBaseTop + i * itemStackDistance;
        card.dataset.stickyTop = `${cardStickyTop}`;
        card.style.top = `${cardStickyTop}px`;
      });
      updateStackEffects();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    updateStackEffects();
    const timer = setTimeout(updateStackEffects, 60);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [itemDistance, itemStackDistance, parseStackPosition, updateStackEffects]);

  useEffect(() => {
    updateStackEffects();
  }, [updateStackEffects]);

  return (
    <div className={`scroll-stack-scroller ${className}`.trim()} ref={scrollerRef}>
      <div className="scroll-stack-inner">
        {children}
        <div className="scroll-stack-end" />
      </div>
    </div>
  );
};

export default ScrollStack;