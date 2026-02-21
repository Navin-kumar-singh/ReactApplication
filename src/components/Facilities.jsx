import { useReveal } from "../hooks";
import { MASONRY_ITEMS } from "../data";

export default function Facilities() {
  const headerRef = useReveal();

  return (
    <section className="bg-[#1f3b6d] py-16" id="facilities">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={headerRef} className="reveal mb-12">
          <p className="text-[#ff7a2f] font-semibold text-lg mb-1">World-class Facilities</p>
          <h2 className="text-white text-2xl font-bold mb-3">Innovative Spaces</h2>
        </div>
        <div className="masonry-grid">
          {MASONRY_ITEMS.map((item) => (
            <MasonryItem key={item.label} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MasonryItem({ cls, src, label }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`masonry-item ${cls} reveal`}>
      <img src={src} alt={label} />
      <span>{label}</span>
    </div>
  );
}
