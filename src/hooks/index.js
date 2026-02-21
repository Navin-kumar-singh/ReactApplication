import { useEffect, useRef, useState } from "react";

/* ── useReveal: adds "visible" class when element enters viewport ── */
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ── useStatCounter: counts up to target when in view ── */
export function useStatCounter(target) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const triggered = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !triggered.current) {
          triggered.current = true;
          const dur = 2200, steps = 60;
          let frame = 0;
          const timer = setInterval(() => {
            frame++;
            const eased = 1 - Math.pow(1 - frame / steps, 3);
            const cur = Math.min(Math.round(eased * target), target);
            setCount(cur);
            if (frame >= steps) {
              setCount(target);
              clearInterval(timer);
            }
          }, dur / steps);
        }
      },
      { threshold: 0.35 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return { ref, count };
}

/* ── useScrollTop: shows button after scrolling 500px ── */
export function useScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return show;
}

/* ── useNavShadow: adds shadow to navbar on scroll ── */
export function useNavShadow() {
  const [shadow, setShadow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShadow(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return shadow;
}
