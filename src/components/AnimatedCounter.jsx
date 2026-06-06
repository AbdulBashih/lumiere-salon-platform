import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export default function AnimatedCounter({ value, suffix = '', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1400 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  useEffect(() => {
    return spring.on('change', (latest) => setDisplay(Math.round(latest)));
  }, [spring]);

  return (
    <div ref={ref} className="rounded-[2rem] border border-gold/20 bg-white/8 p-6 text-center">
      <motion.p className="font-display text-4xl font-bold text-gold">{display}{suffix}</motion.p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-champagne/70">{label}</p>
    </div>
  );
}
