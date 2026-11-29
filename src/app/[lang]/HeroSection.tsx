"use client";

import AnimatedText from "@/components/AnimatedText";
import SocialLinks from "@/components/SocialLinks";

type Props = {
  heading: string;
  tagline: string;
};

export default function HeroSection({ heading, tagline }: Props) {
  return (
    <section className="relative flex min-h-dvh items-center sm:pl-14 sm:pr-10 pl-8 pr-6">
      <div className="mx-auto w-full max-w-3xl">
        <AnimatedText
          text={heading}
          as="h1"
          className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
        />
        <p className="mt-4 max-w-xl text-base text-zinc-300 sm:text-lg">
          {tagline}
        </p>
        <span className="animate-bounce-soft mt-8 block text-right text-xs text-zinc-400">Scroll ↓</span>
      </div>

      <div className="absolute bottom-10 left-8 sm:left-14">
        <SocialLinks />
      </div>
    </section>
  );
}
