'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { reasons } from '../../data/reasons';
import ReasonCard from '../../components/ReasonCard';
import RevealButton from '../../components/RevealButton';

export default function GamePage() {
  const [opened, setOpened] = useState<number[]>([]);
  const router = useRouter();

  const handleOpen = (id: number) => {
    if (!opened.includes(id)) {
      setOpened([...opened, id]);
    }
  };

  return (
    <main className="min-h-screen px-6 pb-safe pt-safe py-12">
      <div className="max-w-5xl mx-auto text-center space-y-10">

        <h2 className="text-3xl md:text-4xl font-serif">
          Pequeños motivos
        </h2>

        <p className="text-[#5A5A5A] max-w-xl mx-auto">
          Toca cada uno para descubrir por qué este día quiero compartirlo contigo.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
          {reasons.map((reason) => (
            <ReasonCard
              key={reason.id}
              img={reason.img}
              text={reason.text}
              isOpen={opened.includes(reason.id)}
              onClick={() => handleOpen(reason.id)}
            />
          ))}
        </div>

        {opened.length === reasons.length && (
          <RevealButton
            text="Continuar"
            onClick={() => router.push('/final')}
          />
        )}

      </div>
    </main>
  );
}
