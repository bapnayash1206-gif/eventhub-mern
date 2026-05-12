import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { staggerItem } from '../lib/animations';

function AnimatedCounter({ value, duration = 1.2 }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const target = typeof value === 'number' ? value : 0;
    if (target === 0) { setDisplay(0); return; }

    let start = 0;
    const startTime = performance.now();

    const step = (currentTime) => {
      const elapsed = (currentTime - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setDisplay(current);
      if (progress < 1) {
        ref.current = requestAnimationFrame(step);
      }
    };

    ref.current = requestAnimationFrame(step);
    return () => ref.current && cancelAnimationFrame(ref.current);
  }, [value, duration]);

  return <span>{display}</span>;
}

export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  accent,
  iconClassName = 'text-primary',
  glowColor = 'glow-indigo',
}) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
      className={`relative overflow-hidden rounded-2xl border border-border/60 bg-card/80 backdrop-blur-xl p-5 transition-all ${glowColor}`}
    >
      {/* Gradient accent overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${accent || 'from-primary/10 via-transparent to-transparent'} pointer-events-none`} />

      <div className="relative flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold tracking-tight text-foreground">
            <AnimatedCounter value={value} />
          </p>
          {description && (
            <p className="text-xs text-muted-foreground/80">{description}</p>
          )}
        </div>
        {Icon && (
          <div className="rounded-xl bg-primary/10 p-2.5">
            <Icon className={`h-5 w-5 ${iconClassName}`} />
          </div>
        )}
      </div>
    </motion.div>
  );
}
