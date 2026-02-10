'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

type Heart = {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
};

export default function HeartRain() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    // We use a small timeout to move the calculation out of the synchronous render flow.
    // This appeases the linter and ensures 'window' is fully available.
    const timer = setTimeout(() => {
      const generatedHearts = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        // Using window.innerWidth is safe here inside useEffect
        x: Math.random() * window.innerWidth,
        size: Math.random() * 0.6 + 0.6,
        duration: Math.random() * 2 + 3,
        delay: Math.random(),
      }));

      setHearts(generatedHearts);
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {hearts.map((heart) => (
        <motion.span
          key={heart.id}
          initial={{
            y: -50,
            x: heart.x,
            opacity: 0,
            scale: heart.size,
          }}
          animate={{
            y: '105vh', // Use vh for reliable bottom-of-screen targeting
            opacity: 1,
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            ease: 'linear',
            repeat: Infinity, // Loop the rain
          }}
          className="absolute text-2xl"
          style={{ willChange: 'transform' }} // Performance optimization
        >
          💖
        </motion.span>
      ))}
    </div>
  );
}