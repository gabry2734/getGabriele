"use client";

import SlideUp from "./SlideUp";

const email = "gabrielebianco@getgabriele.it";

type Props = {
  dict: {
    label: string;
    intro: string;
    items: { title: string; text: string; examples: string[] }[];
    cta: string;
    mailSubject: string;
  };
};

export default function ServicesSection({ dict }: Props) {
  const mailto = `mailto:${email}?subject=${encodeURIComponent(dict.mailSubject)}`;

  return (
    <section id="servizi" className="bg-[#EFEFEF] py-24 sm:px-10 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <SlideUp>
            <span className="inline-block skew-x-[16deg] bg-[#4a4a4a] px-6 py-1 text-white">
              <span className="inline-block -skew-x-[16deg] text-xs font-medium uppercase tracking-[0.2em]">
                {dict.label}
              </span>
            </span>
          </SlideUp>

          <SlideUp delay={0.15}>
            <h2 className="mx-auto mt-8 max-w-3xl font-heading text-2xl leading-relaxed text-black sm:text-3xl">
              {dict.intro}
            </h2>
          </SlideUp>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {dict.items.map((item, i) => (
            <SlideUp key={item.title} delay={0.1 + i * 0.12} className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-2xl bg-white p-8">
                <h3 className="text-xl font-semibold tracking-tight text-[#454545]">
                  {item.title}
                </h3>
                <p className="leading-[1.6] text-[#4a4a4a]">{item.text}</p>
                <ul className="mt-2 flex flex-col gap-2">
                  {item.examples.map((ex) => (
                    <li key={ex} className="flex gap-3 text-sm text-[#4a4a4a]">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4a4a4a]" />
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
            </SlideUp>
          ))}
        </div>

        <SlideUp delay={0.2} className="mt-14 flex flex-col items-center gap-3 text-center">
          <a
            href={mailto}
            className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium tracking-wide text-white transition-all duration-300 ease-in-out hover:bg-zinc-800 hover:shadow-lg hover:-translate-y-0.5"
          >
            {dict.cta}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
          </a>
        </SlideUp>
      </div>
    </section>
  );
}
