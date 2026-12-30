"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import type { ProjectVideo } from "@/data/projects";

export function VideoThumbnail({
  video,
  sizes = "(min-width: 768px) 560px, 100vw",
}: {
  video: ProjectVideo;
  sizes?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const titleId = `video-${video.id}-title`;

  return (
    <>
      <button
        type="button"
        aria-label={`Play video: ${video.title}`}
        onClick={() => {
          setOpen(true);
          dialogRef.current?.showModal();
        }}
        className="group relative block aspect-video w-full overflow-hidden rounded-sm border border-line bg-surface"
      >
        <Image
          src={
            video.source === "local"
              ? video.poster
              : `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
          }
          alt=""
          fill
          sizes={sizes}
          className="object-cover motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-bg/30" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent pl-1 text-2xl text-accent-ink shadow-sm group-hover:bg-accent-hover motion-safe:transition-colors motion-safe:duration-150"
        >
          ▶
        </span>
      </button>
      <noscript>
        <a href={video.url} target="_blank" rel="noopener noreferrer">
          Watch video: {video.title}
        </a>
      </noscript>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto max-h-screen w-full max-w-4xl border border-line bg-surface p-0 text-ink backdrop:bg-black/80"
      >
        <div className="flex flex-col gap-4 p-4 md:p-6">
          <Heading level={2} size="xl" display={false} id={titleId}>
            {video.title}
          </Heading>
          <div className="aspect-video w-full bg-bg">
            {!open ? null : video.source === "local" ? (
              <video
                src={video.url}
                poster={video.poster}
                aria-label={video.title}
                controls
                autoPlay
                playsInline
                className="size-full"
              />
            ) : (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                title={video.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="size-full"
              />
            )}
          </div>
          <div className="flex justify-end">
            <Button
              variant="secondary"
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
