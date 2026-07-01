"use client";

import ProjectCarousel from "./ProjectCarousel";

type Props = {
  images: string[];
  title: string;
};

export default function BrowserMockup({ images, title }: Props) {
  return (
    <div className="browser-mockup">
      <div className="browser-titlebar">
        <div className="browser-dots">
          <span className="browser-dot bg-red-500" />
          <span className="browser-dot bg-yellow-500" />
          <span className="browser-dot bg-green-500" />
        </div>
        <div className="browser-url">
          <span className="text-[10px] text-zinc-400 truncate">
            {title.toLowerCase().replace(/\s+/g, "-")}.app
          </span>
        </div>
        <div className="w-16" />
      </div>
      <div className="browser-screen">
        <ProjectCarousel images={images} title={title} isActive={true} />
      </div>
    </div>
  );
}
