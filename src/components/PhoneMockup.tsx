"use client";

import ProjectCarousel from "./ProjectCarousel";

type Props = {
  images: string[];
  title: string;
};

export default function PhoneMockup({ images, title }: Props) {
  return (
    <div className="phone-mockup">
      <div className="phone-screen">
        <ProjectCarousel images={images} title={title} isActive={true} />
      </div>
      <div className="phone-notch" />
    </div>
  );
}
