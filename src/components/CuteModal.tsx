'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function CuteModal({ isOpen, onClose }: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-[#DCC1BC] rounded-3xl p-8 max-w-sm w-full text-center space-y-6"
          >
            <h2 className="text-2xl font-serif text-[#000000] font-bold">
              💖 Gracias por decir que sí
            </h2>

            <p className="text-[#000000]">
              Gracias por elegir compartir este momento conmigo.  
                De verdad significa mucho para mí.
            </p>

            <button
              onClick={onClose}
              className="rounded-full bg-[#C97C7C] px-8 py-3 
                         text-white hover:bg-[#B56B6B]"
            >
              💕
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
