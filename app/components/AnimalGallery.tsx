"use client";
/*
 * Author: Munachi Amadike
 * Date: December 7th, 2026
 * Description: This is the photo gallery for one animal.
 *              It takes the animal's name and a list of images (url, alt text and an optional credit) from Supabase Storage.
 *              It keeps track of which photo is open and lets you close it or switch photos with the buttons or keyboard.
 *              It outputs a responsive grid of thumbnails with a full-size viewer, or a message if there are no photos yet.
 */

import { useCallback, useEffect, useState } from "react";

export interface GalleryImage {
  url: string;
  alt: string;
  credit?: string; // e.g. "Photo: Jane Doe, CC BY-SA 4.0"
}

interface AnimalGalleryProps {
  animalName: string;
  images: GalleryImage[];
}

const AnimalGallery = ({ animalName, images }: AnimalGalleryProps) => {
  // Open photo index (null = closed)
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);

  const showNext = useCallback(() => {
    setOpenIndex((current) =>
      current === null ? null : (current + 1) % images.length
    );
  }, [images.length]);

  const showPrevious = useCallback(() => {
    setOpenIndex((current) =>
      current === null ? null : (current - 1 + images.length) % images.length
    );
  }, [images.length]);

  /* Keyboard controls and scroll lock */
  useEffect(() => {
    if (openIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, showNext, showPrevious]);

  /* Empty state */
  if (images.length === 0) {
    return (
      <p className="text-sm text-[#5D5148]">
        No photos of {animalName} yet. Check back soon!
      </p>
    );
  }

  const current = openIndex === null ? null : images[openIndex];

  return (
    <section aria-label={`${animalName} photo gallery`}>

      {/* Thumbnail grid */}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((image, index) => (
          <li key={image.url}>
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Open photo ${index + 1} of ${images.length}: ${image.alt}`}
              className="block w-full overflow-hidden rounded-xl border border-[#D6CFC1] bg-[#F9F7F1] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFB300]"
            >
              <img
                src={image.url}
                alt={image.alt}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-200 hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {/* Full-size viewer */}
      {current && openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${animalName} photo ${openIndex + 1} of ${images.length}`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4"
          onClick={close}
        >
          {/* Clicks inside don't close the viewer */}
          <div
            className="flex max-h-full w-full max-w-4xl flex-col items-center gap-3"
            onClick={(event) => event.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.url}
              alt={current.alt}
              className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
            />

            <p className="text-center text-sm text-white">{current.alt}</p>
            {current.credit && (
              <p className="text-center text-xs text-[#E8F5E9]">{current.credit}</p>
            )}

            <div className="flex items-center gap-3">
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={showPrevious}
                  className="rounded-lg bg-[#2E7D32] px-4 py-2 font-semibold text-white hover:bg-[#256528] transition-colors cursor-pointer"
                >
                  Previous
                </button>
              )}

              <button
                type="button"
                onClick={close}
                autoFocus
                className="rounded-lg bg-[#FFB300] px-4 py-2 font-semibold text-[#3E342E] hover:bg-[#E6A100] transition-colors cursor-pointer"
              >
                Close
              </button>

              {images.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  className="rounded-lg bg-[#2E7D32] px-4 py-2 font-semibold text-white hover:bg-[#256528] transition-colors cursor-pointer"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AnimalGallery;
