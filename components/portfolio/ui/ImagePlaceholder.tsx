interface ImagePlaceholderProps {
  aspectRatio: string;
  label: string;
  caption?: string;
}

export function ImagePlaceholder({ aspectRatio, label, caption }: ImagePlaceholderProps) {
  return (
    <figure>
      <div className="image-placeholder" style={{ aspectRatio }}>{label}</div>
      {caption && <figcaption className="image-caption">{caption}</figcaption>}
    </figure>
  );
}
