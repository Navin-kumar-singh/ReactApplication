import { useEffect, useRef } from "react";
import { EVENTS } from "../data";

const doubled = [...EVENTS, ...EVENTS];

export default function GrandEvents() {
  const trackRef  = useRef(null);
  const titleRef  = useRef(null);
  const posRef    = useRef(0);
  const lastActiveRef = useRef(null);
  const rafRef    = useRef(null);
  const origCount = EVENTS.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const getHalfWidth = () => {
      const cards = track.querySelectorAll(".event-card");
      let w = 0;
      for (let i = 0; i < origCount; i++) w += cards[i].offsetWidth + 14;
      return w;
    };

    const updateActive = () => {
      const cx = window.innerWidth / 2;
      const cards = track.querySelectorAll(".event-card");
      let closest = null, minDist = Infinity;

      cards.forEach((card) => {
        const r   = card.getBoundingClientRect();
        const mid = r.left + r.width / 2;
        const d   = Math.abs(cx - mid);
        if (d < minDist) { minDist = d; closest = card; }
      });

      if (!closest || closest === lastActiveRef.current) return;
      cards.forEach((c) => c.classList.remove("active"));
      closest.classList.add("active");
      lastActiveRef.current = closest;

      const titleEl = titleRef.current;
      if (titleEl) {
        const h4 = closest.querySelector("h4");
        titleEl.style.opacity = "0";
        setTimeout(() => {
          titleEl.textContent = h4 ? h4.textContent : "";
          titleEl.style.opacity = "1";
        }, 180);
      }
    };

    const animate = () => {
      const hw = getHalfWidth();
      posRef.current -= 0.25;
      if (Math.abs(posRef.current) >= hw) posRef.current = 0;
      track.style.transform = `translate3d(${posRef.current}px, 0, 0)`;
      updateActive();
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <section className="pt-16 pb-12 bg-white" id="events">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 mb-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <p className="text-orange-600 font-bold text-xl">Grand Events</p>
            <h2 className="text-blue-900 font-bold text-2xl mt-1">Events That Inspire</h2>
            <p className="text-gray-500 text-sm mt-3 leading-7 max-w-2xl">
              Explore Beyond Classroom Program. A unique initiative that takes learning out of the
              traditional classroom setting into the real world. Explore Beyond Classroom Program.
              A unique initiative that takes learning out of the traditional classroom setting into
              the real world.
            </p>
          </div>
          <div className="mt-2 flex-shrink-0">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-orange-600 text-white text-sm font-semibold px-6 py-3 rounded-md hover:bg-orange-700 transition duration-300 whitespace-nowrap no-underline"
            >
              View All →
            </a>
          </div>
        </div>
      </div>

      {/* Full-viewport slider */}
      <div id="eventsOuter">
        <div className="events-track" ref={trackRef} id="eventsTrack">
          {doubled.map((ev, i) => (
            <div key={i} className="event-card">
              <img src={ev.img} alt={ev.title} />
              <h4>{ev.title}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* Active title below */}
      <div className="text-center mt-6 px-4" style={{ minHeight: 28 }}>
        <p
          id="activeEventTitle"
          ref={titleRef}
          style={{ transition: "opacity 0.25s ease" }}
        />
      </div>
    </section>
  );
}
