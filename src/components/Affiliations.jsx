import { useReveal } from "../hooks";

export default function Affiliations() {
  const ref = useReveal();

  return (
    <section className="py-10 mt-6 mb-12" style={{ background: "#eef2f8" }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div ref={ref} className="reveal flex flex-col md:flex-row items-center gap-8">
          <div className="md:flex-1">
            <p className="text-[#e8622a] font-bold text-base mb-1">
              Affiliations &amp; Accreditations
            </p>
            <h2 className="text-[#1a3c6e] font-bold text-lg md:text-xl leading-snug">
              Accredited with Pride,<br />Aligned with Excellence.
            </h2>
          </div>
          <div className="flex gap-4">
            {[
              { src: "https://resources.edunexttechnologies.com/web-data/appleglobal/image/cambridge.svg", alt: "Cambridge" },
              { src: "https://resources.edunexttechnologies.com/web-data/appleglobal/image/cbse.svg",      alt: "CBSE" },
            ].map((aff) => (
              <div
                key={aff.alt}
                className="bg-white rounded-2xl p-5 shadow-sm flex items-center justify-center w-28 h-24 hover:shadow-md transition-shadow"
              >
                <img
                  src={aff.src}
                  alt={aff.alt}
                  className="h-14 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
