import { useReveal } from "../hooks";

export default function AboutUs() {
  const revealLeft  = useReveal();
  const revealRight = useReveal();

  return (
    <section className="py-16 md:py-20 bg-white" id="about">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Text */}
          <div ref={revealLeft} className="reveal">
            <p className="text-[#e8622a] font-bold text-base mb-1">About Us</p>
            <h2 className="text-[#1a3c6e] font-bold text-2xl md:text-3xl mb-5">
              Apple Global School
            </h2>
            <p className="text-gray-600 text-[14.5px] leading-relaxed mb-8">
              Founded in 1999, Apple Global School has grown from a much-loved preschool into a leading
              K–12 institution with over 1,400 students. With a global outlook anchored in strong cultural
              roots, AGS celebrates every learner as unique—respecting their individuality, nurturing their
              potential, and preparing them to thrive in a dynamic world. Our school culture is built on
              innovation, care, and resilience, empowering students to grow into confident and compassionate
              global citizens.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#"
                className="border border-gray-400 text-[#1a3c6e] text-sm font-semibold px-6 py-2.5 rounded hover:border-[#1a3c6e] transition-colors flex items-center gap-2 no-underline"
              >
                Know More <span>→</span>
              </a>
              <a
                href="#"
                className="bg-[#1a3c6e] text-white text-sm font-semibold px-6 py-2.5 rounded hover:bg-blue-900 transition-colors flex items-center gap-2 no-underline"
              >
                Virtual Tour <span>→</span>
              </a>
            </div>
          </div>

          {/* Image */}
          <div ref={revealRight} className="reveal">
            <img
              src="https://resources.edunexttechnologies.com/web-data/appleglobal/image/about-school.png"
              alt="Apple Global School Building"
              className="w-full rounded-xl shadow-lg object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
