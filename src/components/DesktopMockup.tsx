"use client";

import ProjectCarousel from "./ProjectCarousel";

type Props = {
  images: string[];
  title: string;
  emptyLabel?: string;
};

export default function DesktopMockup({ images, title, emptyLabel }: Props) {
  return (
    <div className="desktop-mockup">
      <div className="desktop-titlebar">
        <div className="flex items-center gap-1.5">
          <span className="desktop-dot bg-red-500" />
          <span className="desktop-dot bg-yellow-500" />
          <span className="desktop-dot bg-green-500" />
        </div>
        <span className="text-[11px] font-medium text-zinc-400 truncate">
          {title}
        </span>
        <div className="w-14" />
      </div>
      <div className="desktop-screen">
        <ProjectCarousel
          images={images}
          title={title}
          isActive={true}
          aspectRatio="16/9"
          imageScale={1}
          emptyLabel={emptyLabel}
        />
      </div>
    </div>
  );
}
