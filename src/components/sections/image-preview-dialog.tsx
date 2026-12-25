"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export type PreviewImage = { src: string; alt: string };

type ImagePreviewDialogProps = Readonly<{ image: PreviewImage | null; onClose: () => void }>;

/** Native modal dialog: gives focus trapping, Escape-to-close and an inert background for free. */
export function ImagePreviewDialog({ image, onClose }: ImagePreviewDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (image && dialog && !dialog.open) {
            dialog.showModal();
        }
    }, [image]);

    if (!image) {
        return null;
    }

    return (
        <dialog
            ref={dialogRef}
            aria-label={`${image.alt} preview`}
            onClose={onClose}
            onClick={(event) => {
                // A click on the dialog element itself (not its content) means the backdrop was clicked.
                if (event.target === event.currentTarget) {
                    event.currentTarget.close();
                }
            }}
            className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl overflow-hidden rounded-xl border border-border bg-background p-0 text-text-primary backdrop:bg-black/85 backdrop:backdrop-blur-sm"
        >
            <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
                <p className="truncate text-sm font-medium">{image.alt}</p>
                <button
                    type="button"
                    onClick={() => dialogRef.current?.close()}
                    className="mono min-h-9 shrink-0 rounded-md border border-border px-3 text-xs uppercase tracking-wider text-text-secondary transition-colors hover:border-accent hover:text-accent"
                >
                    Close
                </button>
            </div>
            <div className="max-h-[calc(90dvh-3.5rem)] overflow-y-auto overscroll-contain">
                <Image
                    src={image.src}
                    alt={image.alt}
                    width={1600}
                    height={900}
                    sizes="(min-width: 1024px) 1024px, 100vw"
                    className="h-auto w-full"
                />
            </div>
        </dialog>
    );
}
