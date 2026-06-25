"use client";

import AnimatedText from "@/components/AnimatedText";
import SocialLinks from "@/components/SocialLinks";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-dvh items-center px-6">
      <div className="mx-auto w-full max-w-3xl">
        <AnimatedText
          text="La frase giusta per l'homepage non si può trovare in 5 minuti."
          as="h1"
          className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
        />

        <div
          className="mt-10 flex items-center gap-2 text-sm text-zinc-500"
        >
          <span className="h-px w-8 bg-zinc-700" />
          <span>Gabriele</span>
        </div>
      </div>

      <div className="absolute bottom-10 left-6 right-6 mx-auto flex max-w-3xl items-end justify-between">
        <SocialLinks />
        <span className="hidden animate-bounce-soft text-xs text-zinc-600 sm:block">Scroll ↓</span>
      </div>
    </section>
  );
}
