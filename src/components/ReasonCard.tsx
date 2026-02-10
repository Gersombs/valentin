'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

interface Props {
  img: string;
  text: string;
  isOpen: boolean;
  onClick: () => void;
}

export default function ReasonCard({ img, text, isOpen, onClick }: Props) {
  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.05 }}
      className="relative h-40 sm:h-48 md:h-52 cursor-pointer overflow-hidden rounded-2xl"
    >
      <Image
        src={img}
        alt="Reason image"
        fill
        className={`object-cover ${isOpen ? 'brightness-75' : ''}`}
      />

      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 flex items-center justify-center bg-black/40 px-4"
        >
          <p className="text-white text-center text-sm md:text-base">
            {text}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
