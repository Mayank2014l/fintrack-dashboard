import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

const AnimatedCounter = ({ value, prefix = '₹', duration = 2.5 }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const springValue = useSpring(0, { stiffness: 40, damping: 15 });
  const rounded = useTransform(springValue, (latest) => Math.round(latest));

  useEffect(() => {
    springValue.set(value);
  }, [value, springValue]);

  useEffect(() => {
    // value.onChange is deprecated in framer-motion, using value.on("change", ...)
    return rounded.on("change", (v) => setDisplayValue(v));
  }, [rounded]);

  return (
    <motion.span className="currency-premium">
      {prefix}{displayValue.toLocaleString('en-IN')}
    </motion.span>
  );
};

export default AnimatedCounter;
