import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

const BASE = process.env.PUBLIC_URL;
const PHOTO = { "--bg": `url(${BASE}/assets/bg-blush.webp)`, "--bg-sm": `url(${BASE}/assets/bg-blush-sm.webp)` };

export const Ambient = () => {
  const calm = useReducedMotion();
  const x = useMotionValue(-600), y = useMotionValue(-600);
  const sx = useSpring(x, { stiffness: 60, damping: 20 }), sy = useSpring(y, { stiffness: 60, damping: 20 });
  useEffect(() => {
    const move = (e) => { x.set(e.clientX - 280); y.set(e.clientY - 280); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  return (
    <div className="h-ambient" aria-hidden="true">
      <div className="h-photo" style={PHOTO} />
      <i className="h-blob h-b1" /><i className="h-blob h-b2" /><i className="h-blob h-b3" />
      {!calm && <motion.i className="h-glow" style={{ x: sx, y: sy }} />}
      <div className="h-wash" />
    </div>
  );
};
