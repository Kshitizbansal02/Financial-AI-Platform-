import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

export default function AnimatedNumber({ value, duration = 1.5, decimals = 2, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const [displayValue, setDisplayValue] = useState(0);
  const spring = useSpring(0, { duration: duration * 1000, bounce: 0 });

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      setDisplayValue(latest);
    });
    return unsubscribe;
  }, [spring]);

  return (
    <motion.span ref={ref} className="tabular-nums font-mono">
      {prefix}{displayValue.toFixed(decimals)}{suffix}
    </motion.span>
  );
}
