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
  dict: { title: string };
  projects: Project[];
};

export default function ProjectsSection({ dict, projects }: Props) {
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug ?? "");
  const active = projects.find((p) => p.slug === activeSlug) ?? projects[0];

  if (projects.length === 0) return null;

  const paragraphs = active.description.split("\n\n").filter(Boolean);

  return (
    <section className="bg-white py-24 sm:px-10 px-6">
      <div className="mx-auto max-w-5xl">
        <SlideUp>
          <h2 className="mb-14 text-center text-xs font-medium uppercase tracking-[0.2em] text-[#636363]">
            {dict.title}
          </h2>
        </SlideUp>

        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16">
          {/* LEFT: Mockup per progetto */}
          <SlideUp delay={0.1}>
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
              />
            )}
          </SlideUp>

          {/* RIGHT: Tabs + text */}
          <div className="flex w-full flex-col lg:flex-1">
            <SlideUp delay={0.15}>
              <div className="flex items-center gap-8 sm:gap-12">
                {projects.map((project) => (
                  <button
                    key={project.slug}
                    onClick={() => setActiveSlug(project.slug)}
                    className={`flex flex-col items-center gap-3 transition-all duration-300 ease-in-out ${
                      active.slug !== project.slug
                        ? "hover:-translate-y-[3px]"
                        : ""
                    }`}
                  >
                    <div
                      className={`relative h-14 w-14 overflow-hidden rounded-xl transition-all duration-300 ease-in-out sm:h-16 sm:w-16 ${
                        active.slug === project.slug
                          ? "scale-110 ring-2 ring-zinc-500"
                          : "opacity-60 grayscale hover:opacity-90"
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
                          ? "text-white"
                          : "text-zinc-500"
                      }`}
                    >
                      {project.title}
                    </span>
                  </button>
                ))}
              </div>
            </SlideUp>

            <div key={active.slug} className="fade-in mt-8 flex flex-col gap-4">
              <h3 className="text-2xl font-semibold tracking-tight text-[#454545]">
                {active.title}
              </h3>

              {paragraphs.map((p, i) => (
                <p key={i} className="leading-[1.6] text-[#636363]">
                  {p}
                </p>
              ))}

              {active.link && (
                <a
                  href={active.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium tracking-wide text-white transition-all duration-300 ease-in-out hover:bg-zinc-800 hover:shadow-lg hover:-translate-y-0.5"
                >
                  {active.linkLabel || "Apri progetto"}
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
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
