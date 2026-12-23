import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Put gallery images in public/img/ and list them here.
// Optional: { src, position } — position is a Tailwind object-* class (e.g. object-[center_35%]).
const galleryImages = [
  { src: "/img/내부핑크1.jpg", position: "object-[center_50%]" },
  "/img/Dec26_1LONG.jpg",
  "/img/내부2.jpg",
  { src: "/img/cutebearmask.jpg", position: "object-[center_40%]" },
  { src: "/img/내부1.jpg", position: "object-[center_60%]" },
  { src: "/img/cutebearsethoscope.jpg", position: "object-[center_10%]" },
  { src: "/img/내부램프.jpg", position: "object-[center_55%]" },
  { src: "/img/좌측입구.jpg", position: "object-[center_30%]" },
  { src: "/img/클스방석.jpg", position: "object-[center_60%]" },

];

const arrowClass =
  "absolute top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full " +
  "bg-black/30 text-white/80 backdrop-blur-sm transition-colors duration-200 hover:bg-black/50 hover:text-white " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-12 sm:w-12";

export default function Banner() {
  const [active, setActive] = useState(0);
  const scrollerRef = useRef(null);
  const slideRefs = useRef([]);
  // Slide a click is scrolling to, or null when the user is scrolling by hand.
  const targetRef = useRef(null);

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root || galleryImages.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let best = null;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (!best || entry.intersectionRatio > best.intersectionRatio) {
            best = entry;
          }
        }
        if (!best) return;
        const index = Number(best.target.dataset.index);
        if (Number.isNaN(index)) return;
        // Ignore the slides passed on the way to a clicked one.
        if (targetRef.current !== null && targetRef.current !== index) return;
        targetRef.current = null;
        setActive(index);
      },
      {
        root,
        threshold: [0.55, 0.75, 0.9],
      }
    );

    slideRefs.current.forEach((slide) => {
      if (slide) observer.observe(slide);
    });

    const releaseTarget = () => {
      targetRef.current = null;
    };
    const syncActive = () => {
      targetRef.current = null;
      setActive(Math.round(root.scrollLeft / root.clientWidth));
    };
    root.addEventListener("wheel", releaseTarget, { passive: true });
    root.addEventListener("touchstart", releaseTarget, { passive: true });
    root.addEventListener("scrollend", syncActive);

    return () => {
      observer.disconnect();
      root.removeEventListener("wheel", releaseTarget);
      root.removeEventListener("touchstart", releaseTarget);
      root.removeEventListener("scrollend", syncActive);
    };
  }, []);

  function goTo(index) {
    const root = scrollerRef.current;
    const slide = slideRefs.current[index];
    if (!root || !slide) return;
    targetRef.current = index;
    root.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
    setActive(index);
  }

  // Wraps around: next on the last photo returns to the first, and vice versa.
  function step(delta) {
    goTo((active + delta + galleryImages.length) % galleryImages.length);
  }

  if (galleryImages.length === 0) return null;

  return (
    <section id="gallery" className="scroll-mt-20 w-full">
      <div className="relative w-full overflow-hidden bg-black/5 dark:bg-white/5 aspect-[4/5] sm:aspect-[16/9] lg:aspect-[2.2/1]">
        <div
          ref={scrollerRef}
          className="flex h-full w-full overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          aria-label="클리닉 인테리어 갤러리"
        >
          {galleryImages.map((item, i) => {
            const src = typeof item === "string" ? item : item.src;
            const position =
              typeof item === "string" ? "object-center" : item.position || "object-center";

            return (
              <img
                key={src}
                ref={(el) => {
                  slideRefs.current[i] = el;
                }}
                data-index={i}
                src={src}
                alt={`클리닉 인테리어 ${i + 1}`}
                className={
                  "h-full w-full min-w-full basis-full shrink-0 grow-0 snap-start snap-always object-cover brightness-[0.82] contrast-[0.95] " +
                  position
                }
                draggable={false}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-0 bg-black/20" aria-hidden="true" />

        <AnimatePresence>
          {active === 0 && (
            <motion.div
              key="mitox-brand"
              className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeOut", delay: 0.25 }}
            >
              <h2 className="font-tenor text-4xl sm:text-6xl lg:text-7xl font-normal tracking-[0.2em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]">
                Mitox
              </h2>
            </motion.div>
          )}
        </AnimatePresence>

        {galleryImages.length > 1 && (
          <>
            <button
              type="button"
              aria-label="이전 사진"
              onClick={() => step(-1)}
              className={arrowClass + " left-3 sm:left-5"}
            >
              <ChevronLeft className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="다음 사진"
              onClick={() => step(1)}
              className={arrowClass + " right-3 sm:right-5"}
            >
              <ChevronRight className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
            </button>
          </>
        )}

        {galleryImages.length > 1 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center sm:bottom-5">
            <div className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1.5 backdrop-blur-sm">
              {galleryImages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`${i + 1}번째 사진`}
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => goTo(i)}
                  className={
                    "h-2 w-2 rounded-full transition-all duration-200 " +
                    (i === active
                      ? "bg-white scale-110"
                      : "bg-white/45 hover:bg-white/70")
                  }
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
