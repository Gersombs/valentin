'use client';

import { motion } from 'framer-motion';

interface Props {
  text: string;
  onClick: () => void;
}

export default function RevealButton({ text, onClick }: Props) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onClick={onClick}
      className="mt-10 rounded-full bg-[#C97C7C] px-12 py-4 
                 text-white text-lg w-full sm:w-auto
                 hover:bg-[#B56B6B]"
    >
      {text}
    </motion.button>
  );
}
