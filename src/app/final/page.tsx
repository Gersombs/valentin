'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import CuteModal from '../../components/CuteModal';
import HeartRain from '../../components/HeartRain';


export default function FinalPage() {
  const [showModal, setShowModal] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center px-6 pb-safe pt-safe">
      <div className="max-w-xl text-center space-y-10">

        <h1 className="text-4xl md:text-5xl font-serif">
          ¿Quieres ser mi San Valentín?
        </h1>

        <p className="text-[#5A5A5A] text-base md:text-lg">
          Hoy, y todos los días que vengan.
        </p>

        <div className="flex flex-col items-center gap-4 mt-8">
          <button
            onClick={() => {
                setShowModal(true);
                setShowHearts(true);
            }}
            className="w-full sm:w-auto rounded-full bg-[#C97C7C] px-14 py-4 
                       text-white text-lg hover:bg-[#B56B6B]"
          >
            Sí 💕
          </button>

          <button
            onClick={() => router.push('/')}
            className="text-sm text-[#9A9A9A] hover:underline"
          >
            Volver a empezar
          </button>
        </div>
            <p className="fixed bottom-4 left-0 w-full text-center text-xs text-gray-400">
                Hecho con cariño por Gersom 🤍
            </p>
      </div>

      <CuteModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
      {showHearts && <HeartRain />}
      
    </main>
    
  );
}
