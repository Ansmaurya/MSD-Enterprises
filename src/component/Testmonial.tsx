import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";

type T = { name: string; role: string; text: string; img: string };

const DATA: T[] = [
  {
    name: "Hugh Millie-Yate",
    role: "CEO & OWNER",
    text:
      "Maecenas eget ullamcorper dolor placerat ipsum. Aliquam dictum massa eu libero vehicula id dapibus ligula vulputate.",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Spruce Spngclean",
    role: "BUSINESSMAN",
    text:
      "Suspendisse potenti. Curabitur volutpat nibh a nisi dictum, vitae pulvinar arcu maximus.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Gusta Purpleson",
    role: "CHAIRMAN",
    text:
      "Integer feugiat, lorem nec congue faucibus, leo ex sodales lectus, vitae facilisis sapien justo non arcu.",
    img: "https://randomuser.me/api/portraits/men/50.jpg",
  },
  {
    name: "Malcolm Function",
    role: "CEO & OWNER",
    text:
      "Vivamus ut est vitae lorem accumsan rhoncus. Sed id volutpat enim.",
    img: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    name: "Miles Tone",
    role: "BUSINESSMAN",
    text:
      "Proin sed faucibus turpis. Cras feugiat, lectus non suscipit tempus, velit risus ultrices arcu.",
    img: "https://randomuser.me/api/portraits/women/20.jpg",
  },
  {
    name: "Thomas R. Toe",
    role: "PROFESSIONAL & RELIABLE",
    text:
      "Quisque iaculis, eros a bibendum ornare, lorem nibh mattis justo, at rutrum mi leo in ipsum.",
    img: "https://randomuser.me/api/portraits/men/70.jpg",
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [paused, setPaused] = useState(false);
  const SPEED_PX_PER_SEC = 40;          // auto scroll speed
  const RESUME_AFTER_MS = 1600;         // after click

  // helper: one “card step” (card width + track gap)
  const getStep = () => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return 360;
    const card = track.children[0] as HTMLElement;
    const gap = parseFloat(getComputedStyle(track).gap || "0");
    const w = card.getBoundingClientRect().width;
    return w + gap;
  };

  // wrap-around for seamless loop
  const normalize = () => {
    const c = containerRef.current;
    if (!c) return;
    const half = c.scrollWidth / 2; // because we render 2 copies
    if (c.scrollLeft >= half) c.scrollLeft -= half;
    if (c.scrollLeft < 0) c.scrollLeft += half;
  };

  // auto-scroll using rAF
  useEffect(() => {
    let raf = 0;
    let prev = 0;
    const tick = (t: number) => {
      if (!prev) prev = t;
      const dt = (t - prev) / 1000;
      prev = t;
      if (!paused && containerRef.current) {
        containerRef.current.scrollLeft += SPEED_PX_PER_SEC * dt;
        normalize();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  // controls
  const next = () => {
    setPaused(true);
    const c = containerRef.current;
    if (!c) return;
    const half = c.scrollWidth / 2;
    const step = getStep();
    if (c.scrollLeft + step >= half) c.scrollLeft -= half; // keep in first copy
    c.scrollBy({ left: step, behavior: "smooth" });
    setTimeout(() => setPaused(false), RESUME_AFTER_MS);
  };

  const prev = () => {
    setPaused(true);
    const c = containerRef.current;
    if (!c) return;
    const step = getStep();
    if (c.scrollLeft - step < 0) c.scrollLeft += c.scrollWidth / 2; // jump back
    c.scrollBy({ left: -step, behavior: "smooth" });
    setTimeout(() => setPaused(false), RESUME_AFTER_MS);
  };

  const Cards = (list: T[]) => (
    <>
      {list.map((t, i) => (
        <div
          key={`${t.name}-${i}`}
          className="bg-white rounded-xl shadow-md p-6 min-w-[320px] max-w-[360px] flex-shrink-0"
        >
          <div className="flex text-yellow-500 mb-3">
            {Array.from({ length: 5 }).map((_, s) => (
              <Star key={s} size={16} className="fill-current" />
            ))}
          </div>
          <p className="text-gray-600 text-sm mb-6">{t.text}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={t.img}
                alt={t.name}
                className="w-10 h-10 rounded-full object-cover"
                loading="lazy"
              />
              <div>
                <h4 className="font-semibold text-sm">{t.name}</h4>
                <p className="text-gray-500 text-xs">{t.role}</p>
              </div>
            </div>
            <Quote size={28} className="text-gray-200" />
          </div>
        </div>
      ))}
    </>
  );

  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Raving Reviews From <br /> Satisfied Clients.
      </h2>

      <div className="relative">
        {/* arrows */}
        <button
          aria-label="Previous"
          onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white shadow-lg p-2 hover:scale-105 transition"
        >
          <ArrowLeft />
        </button>
        <button
          aria-label="Next"
          onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white shadow-lg p-2 hover:scale-105 transition"
        >
          <ArrowRight />
        </button>

        {/* scroller */}
       <div
  ref={containerRef}
  onMouseEnter={() => setPaused(true)}
  onMouseLeave={() => setPaused(false)}
  onTouchStart={() => setPaused(true)}
  onTouchEnd={() => setPaused(false)}
  onScroll={normalize}
  className="overflow-x-hidden no-scrollbar"
>
          {/* track (two copies for infinity) */}
          <div
            ref={trackRef}
            className="flex gap-6 px-12"
            style={{ willChange: "transform" }}
          >
            {Cards(DATA)}
            {Cards(DATA)}
          </div>
        </div>
      </div>
    </section>
  );
}
