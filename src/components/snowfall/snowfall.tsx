import { type CSSProperties, memo } from 'react';

import styles from './snowfall.module.css';

type SnowfallProps = { flakes?: number; className?: string };

/** Deterministic pseudo-random numbers, so flakes do not jump between renders. */
function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

/** Pure-CSS snowfall layer. Decorative: hidden from assistive tech and the pointer. */
export const Snowfall = memo(({ flakes = 36, className }: SnowfallProps) => {
  const random = seeded(flakes * 7 + 3);
  const items = Array.from({ length: flakes }, (_, index) => {
    const size = 2 + random() * 4;
    return {
      key: index,
      style: {
        '--x': `${random() * 100}%`,
        '--size': `${size}px`,
        '--duration': `${9 + random() * 12}s`,
        '--delay': `${-random() * 20}s`,
        '--drift': `${(random() - 0.5) * 60}px`,
        '--opacity': `${0.35 + random() * 0.5}`,
      } as CSSProperties,
    };
  });

  return (
    <div className={`${styles['snowfall']} ${className ?? ''}`} aria-hidden>
      {items.map((item) => (
        <span key={item.key} className={styles['flake']} style={item.style} />
      ))}
    </div>
  );
});
