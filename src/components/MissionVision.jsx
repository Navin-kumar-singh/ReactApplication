import { useEffect, useRef } from "react";

const slides = [
  {
    label: "Mission",
    bg: "#e8f5e9",
    icon: "https://resources.edunexttechnologies.com/web-data/appleglobal/image/mission-icon.svg",
    title: "Empowering Learners to Shape Their Future",
    text: "At Apple Global School, our mission is to empower learners with transformative  .",
  },
  {
    label: "Vision",
    bg: "#fffde7",
    icon: "https://resources.edunexttechnologies.com/web-data/appleglobal/image/vision-icon.svg",
    title: "Shaping Future-Ready Global Citizens",
    text: "Apple Global School envisions  an interconnected and ever-evolving world.",
  },
];

export default function MissionVision() {
  const stageRef      = useRef(null);
  const indexRef      = useRef(0);
  const isTransRef    = useRef(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    // Clone first slide for infinite loop
    const first = stage.querySelector(".mv-slide");
    if (first) stage.appendChild(first.cloneNode(true));

    const getWidth = () => stage.parentElement.clientWidth;

    const goTo = (i, animate) => {
      stage.style.transition = animate
        ? "transform 0.9s cubic-bezier(0.77, 0, 0.175, 1)"
        : "none";
      stage.style.transform = `translate3d(-${i * getWidth()}px, 0, 0)`;
    };

    const next = () => {
      if (isTransRef.current) return;
      isTransRef.current = true;
      indexRef.current++;
      goTo(indexRef.current, true);

      const onEnd = () => {
        stage.removeEventListener("transitionend", onEnd);
        const total = stage.querySelectorAll(".mv-slide").length;
        if (indexRef.current === total - 1) {
          indexRef.current = 0;
          goTo(0, false);
        }
        isTransRef.current = false;
      };
      stage.addEventListener("transitionend", onEnd);
    };

    const interval = setInterval(next, 5000);
    const onResize = () => goTo(indexRef.current, false);
    window.addEventListener("resize", onResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="bg-white pb-16 md:pb-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="mv-wrapper">
          <div className="mv-stage" ref={stageRef}>
            {slides.map((slide) => (
              <div key={slide.label} className="mv-slide">
                <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-sm overflow-hidden">
                  {/* Colored side panel */}
                  <div
                    className="p-8 md:w-72 flex-shrink-0 flex flex-col justify-between"
                    style={{ background: slide.bg }}
                  >
                    <div>
                      <p className="text-gray-500 text-sm mb-1">Our</p>
                      <h3 className="text-[#1a3c6e] font-bold text-2xl">{slide.label}</h3>
                    </div>
                    <img
                      src={slide.icon}
                      alt={`${slide.label} Icon`}
                      className="w-20 h-20 opacity-60 self-end"
                    />
                  </div>
                  {/* Content */}
                  <div className="p-8 flex-1">
                    <h4 className="text-[#1a3c6e] font-bold text-lg mb-3">{slide.title}</h4>
                    <p className="text-gray-600 text-[14px] leading-relaxed">{slide.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
