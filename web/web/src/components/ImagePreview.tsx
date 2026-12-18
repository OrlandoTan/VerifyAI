interface ImagePreviewProps {
  src: string;
  fileName: string;
}

/*
  Shows the image the user actually uploaded (for sighted and low-vision users).
  alt="" because we cannot describe an image we have not verified: the caption
  gives the file name, and the descriptions themselves are on the page.
*/
export function ImagePreview({ src, fileName }: ImagePreviewProps) {
  return (
    <figure className="mt-6 rounded-lg border border-border bg-white p-4">
      <img src={src} alt="" className="mx-auto max-h-96 w-auto" />
      <figcaption className="mt-3 text-muted">Your image: {fileName}</figcaption>
    </figure>
  );
}
