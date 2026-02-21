import { useState } from "react";
import { NAV_ITEMS, MOB_NAV_ITEMS, ENQUIRE_URL } from "../data";
import { useNavShadow } from "../hooks";

export default function Navbar() {
  const [mobOpen, setMobOpen] = useState(false);
  const [mobAccOpen, setMobAccOpen] = useState({});
  const shadow = useNavShadow();

  const toggleAcc = (label) =>
    setMobAccOpen((prev) => ({ ...prev, [label]: !prev[label] }));

  return (
    <header
      id="navbar"
      className="bg-white sticky top-0 z-50 transition-all duration-300"
      style={{ boxShadow: shadow ? "0 2px 16px rgba(0,0,0,0.1)" : "0 1px 3px rgba(0,0,0,0.06)" }}
    >
      <div className="max-w-[1400px] mx-auto px-5 flex items-center justify-between h-[70px]">
        {/* Logo */}
        <a href="#" className="flex-shrink-0">
          <img
            src="https://resources.edunexttechnologies.com/web-data/appleglobal/image/apple-global-school-logo.svg"
            alt="Apple Global School"
            className="h-[52px] w-auto"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 text-[13.5px] font-semibold text-[#1a3c6e]">
          {/* Home icon */}
          <a href="#" className="px-2 py-2 hover:text-[#c8202d] transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
          </a>

          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="nav-item relative">
              <button className="px-3 py-2 flex items-center gap-1 hover:text-[#c8202d] transition-colors font-semibold text-[13.5px] bg-transparent border-none cursor-pointer text-[#1a3c6e] font-[Poppins]">
                {item.label}
                <svg className="w-3 h-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>
              </button>
              <div className="nav-drop" style={{ minWidth: item.minWidth || 200 }}>
                {item.links.map((link, i) => (
                  <a
                    key={link}
                    href="#"
                    className="drop-link"
                    style={{ borderBottom: i < item.links.length - 1 ? "1px solid #f9fafb" : "none" }}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}

          <a href="#" className="px-3 py-2 hover:text-[#c8202d] transition-colors">
            Contact Us
          </a>

          <a
            href={ENQUIRE_URL}
            target="_blank"
            rel="noreferrer"
            className="ml-3 bg-[#e8622a] text-white px-5 py-2 rounded font-semibold text-[13px] hover:bg-orange-600 transition-colors shadow"
          >
            Enquire Now
          </a>
        </nav>

        {/* Hamburger */}
        <button
          onClick={() => setMobOpen(!mobOpen)}
          className="lg:hidden flex flex-col gap-1.5 p-2 bg-transparent border-none cursor-pointer"
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-[#1a3c6e] transition-all duration-300" />
          <span className="block w-6 h-0.5 bg-[#1a3c6e] transition-all duration-300" />
          <span className="block w-6 h-0.5 bg-[#1a3c6e] transition-all duration-300" />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="mob-menu"
        className={`lg:hidden bg-white border-t border-gray-100 ${mobOpen ? "open" : ""}`}
      >
        <div className="px-5 py-4 space-y-1">
          {MOB_NAV_ITEMS.map((item) => (
            <div key={item.label} className="border-b border-gray-100">
              <button
                onClick={() => toggleAcc(item.label)}
                className="w-full flex justify-between items-center py-3 text-sm font-semibold text-[#1a3c6e] bg-transparent border-none cursor-pointer font-[Poppins]"
              >
                {item.label}
                <span className="text-lg leading-none">{mobAccOpen[item.label] ? "−" : "+"}</span>
              </button>
              {mobAccOpen[item.label] && (
                <div className="pl-4 pb-3 space-y-2">
                  {item.links.map((link) => (
                    <a key={link} href="#" className="block text-sm text-gray-600 py-1 hover:text-[#c8202d] no-underline">
                      {link}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href="#" className="block py-3 text-sm font-semibold text-[#1a3c6e] border-b border-gray-100 no-underline">
            Happenings
          </a>
          <a href="#" className="block py-3 text-sm font-semibold text-[#1a3c6e] no-underline">
            Contact Us
          </a>
          <a
            href={ENQUIRE_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-3 block text-center bg-[#e8622a] text-white py-3 rounded font-semibold text-sm no-underline"
          >
            Enquire Now
          </a>
        </div>
      </div>
    </header>
  );
}
