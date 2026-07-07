"use client";

import ProjectCarousel from "./ProjectCarousel";

type Props = {
  images: string[];
  title: string;
  bgWhite?: boolean;
  imageFit?: "cover" | "contain";
  imageScale?: number;
  screenClassName?: string;
  projectSlug?: string;
};

export default function PhoneMockup({ images, title, bgWhite, imageFit, imageScale, screenClassName, projectSlug }: Props) {
  return (
    <div className="phone-mockup" data-project={projectSlug}>
      <div className={`phone-screen ${screenClassName ?? ""}`} style={bgWhite ? { background: "#fff" } : undefined}>
        <ProjectCarousel images={images} title={title} isActive={true} imageFit={imageFit} imageScale={imageScale} />
      </div>
      <div className="phone-notch" />
    </div>
  );
}
