"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

type InterestPhoto = {
  src: string;
  largeSrc: string;
  alt: string;
  title: string;
};

function moveCards(track: HTMLUListElement | null, direction: number) {
  const first = track?.children[0];
  const second = track?.children[1];
  if (!track || !first || !second) return;

  const distance = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  const end = track.scrollWidth - track.clientWidth;
  const current = track.scrollLeft;

  if (direction > 0 && current >= end - 1) {
    track.scrollTo({ left: 0 });
  } else if (direction < 0 && current <= 1) {
    track.scrollTo({ left: end });
  } else {
    track.scrollBy({ left: distance * direction });
  }
}

export default function InterestPhotoGallery({
  title,
  description,
  photos,
}: {
  title: string;
  description: string;
  photos: readonly [InterestPhoto, ...InterestPhoto[]];
}) {
  const [playing, setPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const track = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  useEffect(() => {
    const strip = track.current;
    if (!playing || !strip) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canHover = window.matchMedia("(hover: hover)");
    let timer: number | undefined;
    let direction = 1;

    const visibility = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.intersectionRatio < 0.45) return;

      timer = window.setInterval(() => {
        if (document.hidden || reducedMotion.matches || (canHover.matches && strip.matches(":hover"))) return;

        const end = strip.scrollWidth - strip.clientWidth;
        if (strip.scrollLeft >= end - 1) direction = -1;
        if (strip.scrollLeft <= 1) direction = 1;
        moveCards(strip, direction);
      }, 4800);
    }, { threshold: 0.45 });

    visibility.observe(strip);
    return () => {
      visibility.disconnect();
      window.clearInterval(timer);
    };
  }, [playing]);

  function openPhoto(index: number, button: HTMLButtonElement) {
    opener.current = button;
    setPlaying(false);
    setActiveIndex(index);
    dialog.current?.showModal();
    closeButton.current?.focus();
  }

  function closePhoto() {
    setActiveIndex(null);
    opener.current?.focus({ preventScroll: true });
  }

  function step(direction: number) {
    setActiveIndex((current) =>
      current === null ? current : (current + direction + photos.length) % photos.length,
    );
  }

  function stepTrack(direction: number) {
    setPlaying(false);
    moveCards(track.current, direction);
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <section
      className="about-interests"
      id="personal-interests"
      aria-labelledby="about-interests-title"
    >
      <div className="interest-gallery-header">
        <div>
          <h3 id="about-interests-title">{title}</h3>
          <p>{description}</p>
        </div>
        <div className="interest-gallery-controls" role="group" aria-label="Photo gallery controls">
          <button
            className="interest-playback"
            type="button"
            aria-label={playing ? "Pause sliding photos" : "Play sliding photos"}
            onClick={() => setPlaying((current) => !current)}
          >
            <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
          </button>
          <button type="button" aria-label="Scroll to previous photo" onClick={() => stepTrack(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" aria-label="Scroll to next photo" onClick={() => stepTrack(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <ul
        className="interest-photos"
        role="list"
        aria-label="Hiking photos"
        ref={track}
        onFocusCapture={() => setPlaying(false)}
        onPointerDown={() => setPlaying(false)}
        onWheel={(event) => {
          if (event.deltaX || event.shiftKey) setPlaying(false);
        }}
      >
        {photos.map((photo, index) => (
          <li key={photo.src}>
            <button
              className="interest-photo"
              type="button"
              aria-haspopup="dialog"
              aria-label={`Enlarge photo: ${photo.title}`}
              onClick={(event) => openPhoto(index, event.currentTarget)}
            >
              <Image src={photo.src} alt={photo.alt} width={840} height={630} />
              <span className="interest-photo-expand" aria-hidden="true">↗</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        className="interest-lightbox"
        ref={dialog}
        aria-labelledby="interest-lightbox-title"
        onClose={closePhoto}
        onKeyDown={handleKeys}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <figure>
          <div className="interest-lightbox-frame">
            {activePhoto && (
              <Image
                src={activePhoto.largeSrc}
                alt={activePhoto.alt}
                width={2048}
                height={1536}
                loading="eager"
              />
            )}
          </div>
          <figcaption className="interest-lightbox-caption">
            <span id="interest-lightbox-title" aria-live="polite" aria-atomic="true">
              {activePhoto?.title ?? "Hiking photos"}
            </span>
            <div className="interest-lightbox-controls">
              {activeIndex !== null && (
                <span className="interest-lightbox-position">
                  {activeIndex + 1} / {photos.length}
                </span>
              )}
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)}>
                <span aria-hidden="true">←</span>
              </button>
              <button type="button" aria-label="Next photo" onClick={() => step(1)}>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </figcaption>
        </figure>
        <button
          className="interest-lightbox-close"
          type="button"
          ref={closeButton}
          aria-label="Close photo viewer"
          onClick={() => dialog.current?.close()}
        >
          <span aria-hidden="true">×</span>
        </button>
      </dialog>
    </section>
  );
}
