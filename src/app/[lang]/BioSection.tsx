"use client";

import SlideUp from "@/components/SlideUp";

type Props = {
  dict: {
    bio: { label: string; text: string };
  };
};

export default function BioSection({ dict }: Props) {
  return (
    <section className="bio-bg section-fade-top pt-24 pb-28 sm:px-10 px-6">
      <div className="relative mx-auto max-w-5xl text-center">
        <SlideUp>
          <span className="inline-block skew-x-[16deg] bg-[#4a4a4a] px-6 py-1 text-white">
            <span className="inline-block -skew-x-[16deg] text-xs font-medium uppercase tracking-[0.2em]">
              {dict.bio.label}
            </span>
          </span>
        </SlideUp>

        <SlideUp delay={0.15}>
          <h2 className="mt-8 font-heading text-2xl leading-relaxed text-black sm:text-3xl">
            {dict.bio.text}
          </h2>
        </SlideUp>
      </div>
    </section>
  );
}
