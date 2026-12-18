import { motion, useScroll, useTransform } from "framer-motion";
import { Mic } from "lucide-react";
import { TUTOR_URL } from "./shared";

export const Logo = () => (
  <svg className="h-logo" viewBox="0 0 40 32" aria-hidden="true">
    <defs><linearGradient id="hlg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#FF8FBF" /><stop offset=".55" stopColor="#E8458B" /><stop offset="1" stopColor="#A66BD6" /></linearGradient></defs>
    <path d="M3 29 L18 4 L24 14" fill="none" stroke="url(#hlg)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 29 L27 9 L37 29" fill="none" stroke="#FFB199" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Nav = () => {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 120], ["rgba(255,255,255,0.35)", "rgba(255,255,255,0.82)"]);
  const shadow = useTransform(scrollY, [0, 120], ["0 0 0 rgba(120,30,70,0)", "0 14px 40px rgba(120,30,70,0.12)"]);
  const blur = useTransform(scrollY, [0, 120], ["blur(8px) saturate(120%)", "blur(22px) saturate(150%)"]);
  return (
    <motion.header className="h-nav" style={{ background: bg, boxShadow: shadow, backdropFilter: blur, WebkitBackdropFilter: blur }} data-testid="home-nav">
      <a href="#top" className="h-brand" data-testid="home-logo"><Logo /><span>Aaroh</span></a>
      <nav className="h-links" aria-label="Sections">
        <a href="#features" data-testid="nav-features">Features</a>
        <a href="#how" data-testid="nav-how">How it works</a>
        <a href="#languages" data-testid="nav-languages">Languages</a>
      </nav>
      <a className="h-btn h-btn-sm" href={TUTOR_URL} data-testid="nav-open-tutor"><Mic size={16} aria-hidden="true" />Open tutor</a>
    </motion.header>
  );
};
