import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { Mic, ArrowRight, Hand, Sigma } from "lucide-react";
import { TUTOR_URL, reveal } from "./shared";

const Float = ({ className, depth, mx, my, children, delay, testid, calm }) => {
  const x = useTransform(mx, (v) => v * depth), y = useTransform(my, (v) => v * depth);
  return (
    <motion.div className={`h-float ${className}`} style={calm ? {} : { x, y }} initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ delay, duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }} data-testid={testid}>
      <div className="h-float-in">{children}</div>
    </motion.div>
  );
};

const OrbScene = () => {
  const calm = useReducedMotion();
  const mx = useSpring(useMotionValue(0), { stiffness: 50, damping: 16 });
  const my = useSpring(useMotionValue(0), { stiffness: 50, damping: 16 });
  const move = (e) => {
    if (calm) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width / 2) / r.width * 40);
    my.set((e.clientY - r.top - r.height / 2) / r.height * 40);
  };
  const ox = useTransform(mx, (v) => v * -0.4), oy = useTransform(my, (v) => v * -0.4);
  return (
    <div className="h-scene" onPointerMove={move} onPointerLeave={() => { mx.set(0); my.set(0); }} data-testid="hero-orb-scene">
      <motion.div className="h-orb-wrap" style={calm ? {} : { x: ox, y: oy }} aria-hidden="true">
        <div className="h-orb-halo" /><div className="h-orb-ring" />
        <div className="h-orb"><span className="h-glyph"><i /><i /><i /><i /><i /></span></div>
      </motion.div>
      <Float className="h-f1" depth={0.9} mx={mx} my={my} delay={0.5} calm={calm} testid="hero-card-formula">
        <small><Sigma size={14} aria-hidden="true" /> Lesson visual</small><b className="h-formula">V = I × R</b>
      </Float>
      <Float className="h-f2" depth={1.4} mx={mx} my={my} delay={0.7} calm={calm} testid="hero-card-transcript">
        <small>Example question</small><p lang="hi">“Ohm ka law kya hai? Simple circuit mein samjhao.”</p>
      </Float>
      <Float className="h-f3" depth={1.1} mx={mx} my={my} delay={0.9} calm={calm} testid="hero-card-interrupt">
        <Hand size={16} aria-hidden="true" /><span>Interrupt anytime, just speak</span>
      </Float>
    </div>
  );
};

export const Hero = () => {
  const ref = useRef(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const blur = useTransform(scrollYProgress, [0, 0.8], ["blur(0px)", "blur(14px)"]);
  return (
    <section id="top" ref={ref} className="h-hero" data-testid="hero-section">
      <motion.div className="h-hero-copy" style={calm ? {} : { opacity: fade, y: lift, filter: blur }}>
        <motion.p className="h-eyebrow" variants={reveal} initial="hidden" animate="show" custom={0}><span className="h-dot" />Voice-first STEM tutor</motion.p>
        <motion.h1 variants={reveal} initial="hidden" animate="show" custom={1}>Learn in your<br /><em>language.</em></motion.h1>
        <motion.p className="h-lead" variants={reveal} initial="hidden" animate="show" custom={2}>
          Talk to Aaroh in Hindi or Marathi, mixed with the English technical terms you already use. It explains out loud, draws the formula or code as it goes, and stops the moment you have a question.
        </motion.p>
        <motion.div className="h-ctas" variants={reveal} initial="hidden" animate="show" custom={3}>
          <a className="h-btn" href={TUTOR_URL} data-testid="hero-start-learning"><Mic size={18} aria-hidden="true" />Start learning<ArrowRight size={18} aria-hidden="true" /></a>
          <a className="h-btn h-btn-ghost" href="#how" data-testid="hero-how-it-works">See how it works</a>
        </motion.div>
        <motion.ul className="h-chips" variants={reveal} initial="hidden" animate="show" custom={4} aria-label="Supported languages">
          <li lang="hi">हिन्दी</li><li lang="mr">मराठी</li><li>English terms</li>
        </motion.ul>
      </motion.div>
      <OrbScene />
    </section>
  );
};
