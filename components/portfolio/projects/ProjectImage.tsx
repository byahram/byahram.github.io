"use client";

import Image from "next/image";
import { useState } from "react";
import { ImagePlaceholder } from "@/components/portfolio/ui/ImagePlaceholder";
import type { ProjectImageAsset } from "@/types/project";

export function ProjectImage({ asset }: { asset: ProjectImageAsset }) {
  const [failedSource, setFailedSource] = useState<string>();
  if (!asset.src || asset.src === failedSource) {
    return <ImagePlaceholder aspectRatio="3 / 1" label="Service screenshot pending" caption={asset.caption} />;
  }
  const src = asset.src;
  return (
    <figure>
      <div className="project-image-frame">
        <Image src={src} alt={asset.alt} fill unoptimized loading="eager" onError={() => setFailedSource(src)} />
      </div>
      {asset.caption && <figcaption className="image-caption">{asset.caption}</figcaption>}
    </figure>
  );
}
