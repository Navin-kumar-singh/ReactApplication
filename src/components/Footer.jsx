import { QUICK_LINKS } from "../data";

export default function Footer() {
  return (
    <footer className="bg-[#1a3c6e] text-white">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14">
        <div className="grid md:grid-cols-3 gap-10">

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6 text-white">
              CONTACT US
            </h4>
            <ul className="space-y-4 text-[13.5px] text-white/75">
              <li>
                <a
                  href="tel:+917573001612"
                  className="flex items-center gap-3 hover:text-white transition-colors no-underline text-white/75"
                >
                  <IconCircle>
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </IconCircle>
                  +91 75730 01612
                </a>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/aD7BXpCfegp2H84r6"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 hover:text-white transition-colors no-underline text-white/75"
                >
                  <IconCircle className="mt-0.5">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </IconCircle>
                  Shela Extension, Ahmedabad, Gujarat 382210.
                </a>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/aD7BXpCfegp2H84r6"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2 rounded transition-colors no-underline"
                >
                  ➤ Get Directions
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6 text-white">
              QUICK LINKS
            </h4>
            <ul className="space-y-3 text-[13.5px] text-white/75">
              {QUICK_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="flex items-center gap-2 hover:text-white transition-colors no-underline text-white/75"
                  >
                    <span className="text-[#e8622a]">→</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Google Map */}
          <div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.4175!2d72.4748!3d23.0146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b7e2e6c3b25%3A0x1234567890abcdef!2sApple%20Global%20School!5e0!3m2!1sen!2sin!4v1234567890"
              className="w-full h-44 rounded-xl border-0 grayscale hover:grayscale-0 transition-all duration-300"
              allowFullScreen
              loading="lazy"
              title="Apple Global School Location"
            />
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-4 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-white/40 text-xs">
          <p>
            © Copyright 2025{" "}
            <strong className="text-white/60">Apple Global School</strong>
          </p>
          <p>
            Designed &amp; Maintained By{" "}
            <strong className="text-white/60">Edunext Technologies Pvt. Ltd.</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}

function IconCircle({ children, className = "" }) {
  return (
    <div
      className={`w-8 h-8 rounded-full border border-white/30 flex items-center justify-center flex-shrink-0 ${className}`}
    >
      {children}
    </div>
  );
}
