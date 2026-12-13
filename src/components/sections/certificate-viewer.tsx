"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { LinkArrow } from "@/components/ui/link-arrow";
import type { Certificate } from "@/data/certificates";

export function CertificateViewer({
  certificate,
}: {
  certificate: Certificate;
}) {
  const { image, title, credentialId, pdf, id } = certificate;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);

  if (!image) return null;

  const titleId = `cert-${id}-title`;

  return (
    <>
      <button
        type="button"
        aria-label={`View certificate: ${title}`}
        onClick={() => {
          setOpened(true);
          dialogRef.current?.showModal();
        }}
        className="relative block aspect-4/3 w-full overflow-hidden border border-line"
      >
        <Image
          src={image.src}
          alt=""
          fill
          sizes="(min-width: 768px) 320px, 45vw"
          className="object-cover object-top"
        />
      </button>
      <noscript>
        <a href={image.src} target="_blank" rel="noopener noreferrer">
          Open certificate image: {title}
        </a>
      </noscript>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto max-h-screen w-full max-w-3xl border border-line bg-surface p-0 text-ink backdrop:bg-ink/60"
      >
        <div className="flex flex-col gap-4 p-4 md:p-6">
          <Heading level={2} size="xl" display={false} id={titleId}>
            {title}
          </Heading>
          {opened ? (
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 768px) 768px, 100vw"
              className="h-auto w-full border border-line"
            />
          ) : null}
          {credentialId ? (
            <p className="font-mono text-sm text-ink-muted">
              Credential ID: {credentialId}
            </p>
          ) : null}
          <div className="flex flex-wrap items-center justify-between gap-4">
            {pdf ? (
              <LinkArrow href={pdf} external>
                Open PDF
              </LinkArrow>
            ) : (
              <span />
            )}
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
