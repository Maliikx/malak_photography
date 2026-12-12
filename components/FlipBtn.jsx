"use client";
import { motion } from "framer-motion";

// Button whose label rolls up on hover to reveal a restyled copy underneath.
const FlipBtn = ({ dataCal, children, onClick, className = "", hoverStyle = "", type = "button", ...rest }) => (
  <motion.button
    type={type}
    data-cal-link={dataCal}
    data-cal-config={dataCal ? '{"theme":"dark"}' : undefined}
    onClick={onClick}
    initial="initial"
    whileHover="hovered"
    whileFocus="hovered"
    className={`relative inline-block cursor-pointer overflow-hidden whitespace-nowrap w-fit ${className}`}
    {...rest}
  >
    <motion.span
      className="block"
      transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.35 }}
      variants={{ initial: { y: 0 }, hovered: { y: "-100%" } }}
    >
      {children}
    </motion.span>
    <motion.span
      aria-hidden="true"
      className={`absolute inset-0 flex items-center justify-center ${hoverStyle}`}
      transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.35 }}
      variants={{ initial: { y: "100%" }, hovered: { y: 0 } }}
    >
      {children}
    </motion.span>
  </motion.button>
);

export default FlipBtn;
