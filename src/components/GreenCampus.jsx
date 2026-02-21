import { useStatCounter } from "../hooks";
import { GREEN_STATS } from "../data";

function StatBox({ target, suffix, label, extra, small }) {
  const { ref, count } = useStatCounter(target);

  return (
    <div
      ref={ref}
      className="stat-box px-8 py-4 text-center"
      style={{ borderRight: "1px solid rgba(255,255,255,0.2)" }}
    >
      <p
        className={`stat-num text-white font-bold ${small ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl"}`}
      >
        {count.toLocaleString()}{suffix}
      </p>
      {extra && <p className="text-white text-xs font-semibold">{extra}</p>}
      <p className="text-white/60 text-xs mt-2 leading-snug">
        {label.split("\n").map((line, i) => (
          <span key={i}>
            {line}
            {i < label.split("\n").length - 1 && <br />}
          </span>
        ))}
      </p>
    </div>
  );
}

export default function GreenCampus() {
  return (
    <section
      className="relative py-16 md:py-20 overflow-hidden"
      style={{ background: "#1a3c6e" }}
    >
      {/* Background aerial image */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "url('https://edunext-main-storage-cf.edunexttechnologies.com/appleglobal/school___static/1765857619963_DJI_0360.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 text-center">
        <p className="text-[#e8622a] font-bold text-2xl mb-1">Gujarat's</p>
        <h2 className="text-white font-semibold text-xl md:text-2xl mb-14">
          1<sup className="text-sm">st</sup> Platinum Rated Green Campus
        </h2>

        <div
          className="flex flex-wrap justify-center"
          style={{ borderLeft: "1px solid rgba(255,255,255,0.2)" }}
        >
          {GREEN_STATS.map((stat) => (
            <StatBox key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
