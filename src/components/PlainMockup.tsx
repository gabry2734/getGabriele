"use client";

import ProjectCarousel from "./ProjectCarousel";

type Props = {
  images: string[];
  title: string;
};

export default function PlainMockup({ images, title }: Props) {
  return (
    <div className="plain-mockup">
      <ProjectCarousel images={images} title={title} isActive={true} />
    </div>
  );
}
