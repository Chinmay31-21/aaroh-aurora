import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export const Cursor = () => {
  const calm = useReducedMotion();
  const [fine] = useState(() => window.matchMedia("(pointer: fine)").matches);
  const [hover, setHover] = useState(false);
  const [shown, setShown] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 220, damping: 24, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 220, damping: 24, mass: 0.6 });
  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY); setShown(true);
      setHover(!!e.target.closest?.("a, button, [data-cursor]"));
    };
    const leave = () => setShown(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); };
  }, [x, y]);
  if (!fine || calm) return null;
  return (
    <>
      <motion.div className="h-cursor-ring" style={{ x: rx, y: ry }} animate={{ scale: hover ? 1.9 : 1, opacity: shown ? 1 : 0 }} transition={{ duration: 0.22 }} aria-hidden="true" />
      <motion.div className="h-cursor-dot" style={{ x, y }} animate={{ opacity: shown && !hover ? 1 : 0 }} aria-hidden="true" />
    </>
  );
};
