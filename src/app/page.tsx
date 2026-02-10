'use client';

import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center px-6 pb-safe pt-safe">
      <div className="max-w-xl text-center space-y-8">
        
        <h1 className="text-3xl md:text-5xl font-serif text-[#2B2B2B] leading-tight">
          Tengo algo especial que preguntarte
        </h1>

        <p className="text-base md:text-lg text-[#5A5A5A]">
          Tómate un momento…  
          Esto lo hice pensando solo en ti.
        </p>

        <button
          onClick={() => router.push('/game')}
          className="mt-6 inline-flex items-center justify-center rounded-full 
                     bg-[#C97C7C] px-10 py-4 text-white text-lg
                     transition-all duration-300
                     hover:bg-[#B56B6B] hover:scale-105
                     focus:outline-none"
        >
          Comenzar
        </button>

      </div>
    </main>
  );
}
