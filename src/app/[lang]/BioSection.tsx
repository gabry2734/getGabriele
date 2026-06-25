"use client";

import SlideUp from "@/components/SlideUp";

type Props = {
  dict: {
    bio: { label: string; text: string };
  };
};

export default function BioSection({ dict }: Props) {
  return (
    <section className="border-t border-zinc-800 px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <SlideUp>
          <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            {dict.bio.label}
          </span>
        </SlideUp>

        <SlideUp delay={0.15}>
          <p className="text-xl leading-relaxed text-zinc-300 sm:text-2xl">
            {dict.bio.text}
          </p>
        </SlideUp>

        <SlideUp delay={0.3}>
          <div className="mt-6 h-px w-16 bg-zinc-700" />
        </SlideUp>
      </div>
    </section>
  );
}
