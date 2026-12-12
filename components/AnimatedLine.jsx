"use client";
import { useEffect, useRef } from "react";

// A hairline that draws itself across the page when it scrolls into view.
const AnimatedLine = ({ className = "" }) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.style.transform = "scaleX(1)";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`h-px w-full origin-left bg-current opacity-60 transition-transform duration-[1.2s] ease-in-out-quart ${className}`}
      style={{ transform: "scaleX(0)" }}
    />
  );
};

export default AnimatedLine;
