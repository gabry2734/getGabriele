"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import Image from "next/image";
import SlideUp from "./SlideUp";
import PhoneMockup from "./PhoneMockup";
import BrowserMockup from "./BrowserMockup";
import DesktopMockup from "./DesktopMockup";
import PlainMockup from "./PlainMockup";

type Props = {
  dict: {
    title: string;
    descriptions: Record<string, string>;
    openProject: string;
    comingSoon: string;
  };
  projects: Project[];
};

export default function ProjectsSection({ dict, projects }: Props) {
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug ?? "");
  const active = projects.find((p) => p.slug === activeSlug) ?? projects[0];

  if (projects.length === 0) return null;

  const paragraphs = (dict.descriptions[active.slug] ?? "").split("\n\n").filter(Boolean);
  // I siti (layout desktop) prendono tutta la larghezza, con il testo sotto.
  const isDesktop = active.layout === "desktop";

  return (
    <section className="bg-white py-24 sm:px-10 px-6">
      <div className="mx-auto max-w-5xl">
        <SlideUp>
          <h2 className="mb-14 text-center text-xs font-medium uppercase tracking-[0.2em] text-[#4a4a4a]">
            {dict.title}
          </h2>
        </SlideUp>

        <SlideUp delay={0.15}>
          <div className="mb-12 flex items-center justify-center gap-8 sm:gap-12">
            {projects.map((project) => (
              <button
                key={project.slug}
                onClick={() => setActiveSlug(project.slug)}
                className={`flex flex-col items-center gap-3 rounded-xl outline-none transition-all duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-zinc-800 focus-visible:ring-offset-4 ${
                  active.slug !== project.slug
                    ? "hover:-translate-y-[3px]"
                    : ""
                }`}
              >
                <div
                  className={`relative h-14 w-14 overflow-hidden rounded-xl transition-all duration-300 ease-in-out sm:h-16 sm:w-16 ${
                    active.slug === project.slug
                      ? "scale-110 ring-2 ring-zinc-800"
                      : "opacity-80 saturate-50 hover:opacity-100 hover:saturate-100"
                  }`}
                >
                  <Image
                    src={project.logo}
                    alt={project.title}
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <span
                  className={`whitespace-nowrap text-xs font-medium tracking-wide transition-colors ${
                    active.slug === project.slug
                      ? "text-[#454545]"
                      : "text-zinc-500"
                  }`}
                >
                  {project.title}
                </span>
              </button>
            ))}
          </div>
        </SlideUp>

        <div
          className={`flex flex-col items-center gap-12 ${
            isDesktop ? "" : "lg:flex-row lg:items-start lg:gap-16"
          }`}
        >
          {/* LEFT (sopra, per i desktop): Mockup per progetto */}
          <SlideUp delay={0.1} className={isDesktop ? "w-full" : undefined}>
            {active.layout === "browser" ? (
              <BrowserMockup
                key={active.slug}
                images={active.images}
                title={active.title}
              />
            ) : active.layout === "desktop" ? (
              <DesktopMockup
                key={active.slug}
                images={active.images}
                title={active.title}
                emptyLabel={dict.comingSoon}
              />
            ) : active.layout === "plain" ? (
              <PlainMockup
                key={active.slug}
                images={active.images}
                title={active.title}
              />
            ) : (
              <PhoneMockup
                key={active.slug}
                images={active.images}
                title={active.title}
                projectSlug={active.slug}
              />
            )}
          </SlideUp>

          {/* RIGHT: text */}
          <div className="flex w-full flex-col lg:flex-1">

            <div
              key={active.slug}
              className={`fade-in flex flex-col gap-4 ${isDesktop ? "" : "mt-8"}`}
            >
              <h3 className="text-2xl font-semibold tracking-tight text-[#454545]">
                {active.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {active.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-zinc-100 px-4 py-1.5 text-sm font-medium text-[#4a4a4a]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {paragraphs.map((p, i) => (
                <p key={i} className="leading-[1.6] text-[#4a4a4a]">
                  {p}
                </p>
              ))}

              {active.link ? (
                <a
                  href={active.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium tracking-wide text-white transition-all duration-300 ease-in-out hover:bg-zinc-800 hover:shadow-lg hover:-translate-y-0.5"
                >
                  {active.linkLabel || dict.openProject}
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
              ) : active.linkLabel ? (
                <span className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium tracking-wide text-white">
                  {active.linkLabel}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
