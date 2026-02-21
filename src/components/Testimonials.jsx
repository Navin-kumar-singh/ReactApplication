import { useReveal } from "../hooks";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const ref = useReveal();

  return (
    <section className="bg-white" id="testimonials">
      {/* Blue header bar */}
      <div className="bg-[#1a3c6e] py-8 text-center">
        <p className="text-[#e8622a] font-bold text-xl">Testimonials</p>
        <h2 className="text-white font-semibold text-xl">Voices of Our Community</h2>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-10 py-12">
        <div ref={ref} className="reveal grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.role}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <img
                src={t.img}
                alt={t.role}
                className="w-full h-52 object-cover object-top"
              />
              <div className="bg-[#1a3c6e] px-4 py-3">
                <p className="text-white font-semibold text-sm text-center">{t.role}</p>
              </div>
              <div className="p-6">
                {t.name && (
                  <p className="text-[#e8622a] font-bold text-sm mb-2 text-center">{t.name}</p>
                )}
                <p className="text-gray-600 text-[13.5px] leading-relaxed text-center mb-4">
                  {t.text}
                </p>
                <div className="text-center">
                  <a
                    href="#"
                    className="border border-gray-300 text-[#1a3c6e] text-xs font-semibold px-5 py-2 rounded hover:bg-[#1a3c6e] hover:text-white transition-colors no-underline"
                  >
                    Read More →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
