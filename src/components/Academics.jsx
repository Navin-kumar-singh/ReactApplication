import { useReveal } from "../hooks";
import { CURRICULUM_CARDS } from "../data";

export default function Academics() {
  const revealRef = useReveal();

  return (
    <section className="bg-white pb-2" id="academics">
      {/* Header */}
      <div className="relative max-w-6xl mx-auto px-6 md:px-10 mb-12">
        <div ref={revealRef} className="reveal text-center">
          <p className="text-[#e8622a] font-bold text-4xl md:text-5xl">Academics</p>
          <h2 className="text-[#1a3c6e] font-medium text-lg mt-2">
            Curriculum at Apple Global School
          </h2>
        </div>
        {/* Board icons */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-md w-[90px] h-[90px] flex items-center justify-center hover:shadow-xl transition duration-300">
            <img
              src="https://resources.edunexttechnologies.com/web-data/appleglobal/image/cbse-icon.svg"
              alt="CBSE"
              className="h-12 w-auto"
            />
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 mt-4 shadow-md w-[60px] h-[60px] flex items-center justify-center hover:shadow-xl transition duration-300">
            <img
              src="https://resources.edunexttechnologies.com/web-data/appleglobal/image/cambridge-icon.svg"
              alt="Cambridge"
              className="h-8 w-auto"
            />
          </div>
        </div>
      </div>

      {/* Full-bleed card strip */}
      <div className="flex flex-col sm:flex-row w-full h-[440px] overflow-hidden">
        {CURRICULUM_CARDS.map((card) => (
          <div
            key={card.title}
            className="curriculum-card relative flex-1 overflow-hidden cursor-pointer group transition-all duration-500 ease-in-out"
          >
            <img
              src={card.src}
              alt={card.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <h4 className="font-bold text-lg">{card.title}</h4>
              <p className="text-white/80 text-sm">{card.sub}</p>
            </div>
            <div className="absolute bottom-4 right-4 w-9 h-9 bg-[#e8622a] rounded-full flex items-center justify-center text-white">
              →
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
