import { useScrollTop } from "../hooks";
import { ENQUIRE_URL } from "../data";

export default function FloatingElements() {
  const showScrollTop = useScrollTop();

  return (
    <>
      {/* Right-side vertical Enquire Now tab */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40">
        <a
          href={ENQUIRE_URL}
          target="_blank"
          rel="noreferrer"
          className="block bg-[#1a3c6e] text-white text-xs font-bold tracking-wider py-4 px-2.5 rounded-l-md no-underline"
          style={{
            writingMode: "vertical-rl",
            textOrientation: "mixed",
            transform: "rotate(180deg)",
            letterSpacing: "0.12em",
          }}
        >
          Enquire Now
        </a>
      </div>

      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/+917573001612"
        target="_blank"
        rel="noreferrer"
        title="WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 no-underline"
      >
        <svg className="w-6 h-6 text-white" viewBox="0 0 32 32" fill="currentColor">
          <path d="M16.002 2C8.27 2 2 8.269 2 16c0 2.41.636 4.668 1.747 6.631L2 30l7.566-1.725A13.926 13.926 0 0016.002 30C23.73 30 30 23.73 30 16S23.73 2 16.002 2zm0 25.455a11.478 11.478 0 01-5.852-1.598l-.42-.249-4.491 1.024 1.067-4.376-.274-.449A11.455 11.455 0 014.546 16C4.546 9.663 9.664 4.546 16.003 4.546S27.456 9.663 27.456 16 22.34 27.455 16.002 27.455zm6.29-8.578c-.345-.172-2.039-1.005-2.353-1.12-.316-.117-.547-.172-.776.172-.231.344-.893 1.12-1.094 1.35-.2.228-.402.258-.747.086-.345-.172-1.454-.535-2.77-1.707-1.024-.912-1.716-2.039-1.917-2.383-.2-.345-.022-.533.15-.704.155-.154.345-.402.516-.603.173-.2.23-.345.346-.574.114-.23.057-.431-.029-.603-.086-.172-.776-1.87-1.063-2.561-.28-.673-.563-.582-.776-.592l-.66-.011c-.23 0-.603.086-.919.43s-1.206 1.178-1.206 2.873 1.235 3.33 1.406 3.56c.172.229 2.432 3.716 5.893 5.211.824.355 1.468.568 1.97.727.827.263 1.58.226 2.175.137.664-.1 2.04-.833 2.327-1.637.287-.805.287-1.494.201-1.638-.086-.142-.316-.228-.66-.4z" />
        </svg>
      </a>

      {/* Scroll-to-top button */}
      <button
        id="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-20 right-6 z-40 w-10 h-10 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all ${showScrollTop ? "show" : ""}`}
      >
        <svg className="w-4 h-4 text-[#1a3c6e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </>
  );
}
