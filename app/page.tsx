"use client";
import BtnActions from "@/components/action/btn-actions";
import { FlipWords } from "@/components/ui/flip-words";

export default function Home() {
  const words = [
    "innovators",
    "founders",
    "builders",
    "dreamers",
    "developers",
  ];

  return (
    <section className="flex flex-col items-center justify-center text-center mt-32 space-y-10 px-6">
      {/* Título principal */}
      <h1 className="text-5xl md:text-6xl font-bold text-neutral-800 dark:text-neutral-100">
        Where <span className="text-primary">startups</span> meet the world.
      </h1>

      {/* Subtítulo animado con FlipWords */}
      <h2 className="text-2xl md:text-3xl text-neutral-600 dark:text-neutral-400 font-medium">
        A platform built for <FlipWords words={words} /> 🚀
      </h2>

      {/* Descripción */}
      <p className="max-w-2xl text-neutral-500 dark:text-neutral-400 leading-relaxed">
        <span className="font-semibold text-violet-500">Foundly</span> helps you
        showcase your startup, connect with creators, and grow your vision.
        Publish your startup page, inspire others, and find your next
        co-founder.
      </p>

      {/* Botones de acción */}
      <BtnActions />

      {/* Decoración de fondo sutil */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-linear-to-b from-primary/10 to-transparent -z-10 blur-3xl" />
    </section>
  );
}
