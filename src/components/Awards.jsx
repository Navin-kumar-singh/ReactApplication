import { useEffect, useRef } from "react";
import { AWARD_IMAGES } from "../data";

const doubled = [...AWARD_IMAGES, ...AWARD_IMAGES];

export default function Awards() {
  const trackRef    = useRef(null);
  const activeImgRef = useRef(null);
  const posRef      = useRef(0);
  const currentSrcRef = useRef("");
  const rafRef      = useRef(null);

  useEffect(() => {
    const track     = trackRef.current;
    const activeImg = activeImgRef.current;
    if (!track || !activeImg) return;

    let halfWidth = 0;

    const getHalfWidth = () => {
      const cards = track.querySelectorAll(".award-card");
      const half  = Math.floor(cards.length / 2);
      let w = 0;
      cards.forEach((c, i) => { if (i < half) w += c.offsetWidth + 24; });
      return w;
    };

    const updateActive = () => {
      const wrapRect = track.parentElement.getBoundingClientRect();
      const entryX   = wrapRect.left + 80;
      const cards    = track.querySelectorAll(".award-card");
      let closest = null, minDist = Infinity;

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.right < wrapRect.left || rect.left > wrapRect.right) return;
        const center = rect.left + rect.width / 2;
        const dist   = Math.abs(entryX - center);
        if (dist < minDist) { minDist = dist; closest = card; }
      });

      if (closest) {
        const img    = closest.querySelector("img");
        const newSrc = img ? img.src : "";
        if (newSrc && newSrc !== currentSrcRef.current) {
          currentSrcRef.current = newSrc;
          activeImg.style.opacity = "0";
          setTimeout(() => {
            activeImg.src = newSrc;
            activeImg.style.opacity = "1";
          }, 150);
        }
      }
    };

    const animate = () => {
      if (!halfWidth) halfWidth = getHalfWidth();
      posRef.current -= 0.6;
      if (Math.abs(posRef.current) >= halfWidth) posRef.current = 0;
      track.style.transform = `translateX(${posRef.current}px)`;
      updateActive();
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <section className="py-14 bg-[#f5f6f8]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-6">

          {/* Blue Card */}
          <div
            id="blueCard"
            className="bg-[#1f3b6d] text-white rounded-2xl p-8 flex-shrink-0 h-[200px] flex justify-between items-center shadow-lg"
            style={{ width: 400 }}
          >
            <div>
              <p className="text-[#ff7a2f] font-semibold text-sm mb-2">Awards &amp; Achievements</p>
              <h3 className="text-xl font-bold leading-snug">
                Proudly Awarded,<br />Deeply Rooted
              </h3>
            </div>
            <div className="flex items-center justify-center w-[120px] h-[120px]">
              <img
                id="activeAward"
                ref={activeImgRef}
                src="https://resources.edunexttechnologies.com/web-data/appleglobal/image/award1.png"
                alt="Award"
                className="h-20 object-contain"
                style={{ opacity: 1, transition: "opacity 0.3s ease" }}
              />
            </div>
          </div>

          {/* Infinite Award Track */}
          <div className="flex-1 overflow-hidden">
            <div ref={trackRef} id="awardTrack" className="flex gap-6">
              {doubled.map((src, i) => (
                <div key={i} className="award-card">
                  <img src={src} alt={`Award ${i}`} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
