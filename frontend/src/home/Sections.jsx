import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { AudioLines, Languages, Hand, Sigma, ClipboardCheck, FileText, Tags, Mic, MessageSquare, Save, ArrowRight, ShieldCheck } from "lucide-react";
import { TUTOR_URL, reveal } from "./shared";

const FEATURES = [
  { icon: AudioLines, title: "Live voice tutor", text: "Speak naturally and hear explanations back, with a live transcript of every turn.", wide: true },
  { icon: Languages, title: "Hindi, Marathi + English terms", text: "Mix languages freely. Replies follow your choice or the language Aaroh detects." },
  { icon: Hand, title: "Interrupt anytime", text: "Start talking and Aaroh stops speaking to listen to your question." },
  { icon: Sigma, title: "Lesson visuals", text: "Formulas, code, circuits and arrays appear in step with the explanation.", wide: true },
  { icon: ClipboardCheck, title: "Viva, teach-back, revision", text: "Switch modes to be questioned, explain it back, or revise, with hints when you need them." },
  { icon: FileText, title: "Session notes", text: "Copy, download as Markdown, or print your notes to PDF." },
  { icon: Tags, title: "Your vocabulary", text: "Add keyterms so names and technical words are recognised the way you say them." },
];

const TOPICS = ["Electricity", "Mechanics", "Binary search", "Ohm’s law", "Circuits", "Arrays", "Formulas", "Code walkthroughs"];

export const Marquee = () => (
  <div className="h-marquee" aria-hidden="true">
    <div className="h-marquee-track">{[...TOPICS, ...TOPICS].map((t, i) => <span key={i}>{t}<i /></span>)}</div>
  </div>
);

export const Features = () => (
  <section id="features" className="h-section" data-testid="features-section">
    <motion.p className="h-kicker" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>What Aaroh does</motion.p>
    <motion.h2 variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} custom={1}>A tutor you can talk over, built for STEM.</motion.h2>
    <div className="h-bento">
      {FEATURES.map((f, i) => (
        <motion.article key={f.title} className={`h-card ${f.wide ? "h-wide" : ""}`} variants={reveal} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.3 }} custom={i % 3} whileHover={{ y: -6 }} data-cursor data-testid={`feature-card-${i}`}>
          <span className="h-icon"><f.icon size={22} aria-hidden="true" /></span>
          <h3>{f.title}</h3><p>{f.text}</p>
        </motion.article>
      ))}
    </div>
  </section>
);

const STEPS = [
  { icon: Mic, title: "Start and allow the microphone", text: "Press Start live session. Use a headset for the cleanest interruptions." },
  { icon: MessageSquare, title: "Ask in your language", text: "Ask out loud in Hindi, Marathi or a mix. Watch the visual build as Aaroh explains." },
  { icon: Hand, title: "Interrupt, practise, repeat", text: "Just start talking whenever something is unclear, or switch to viva to test yourself." },
  { icon: Save, title: "Keep your notes", text: "Open Notes to copy, download or print what you covered." },
];

export const Steps = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const grow = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="how" className="h-section h-how" ref={ref} data-testid="how-section">
      <div className="h-how-head">
        <motion.p className="h-kicker" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}>How it works</motion.p>
        <motion.h2 variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1}>From question to understanding, out loud.</motion.h2>
      </div>
      <ol className="h-steps">
        <motion.span className="h-line" style={{ scaleY: grow }} aria-hidden="true" />
        {STEPS.map((s, i) => (
          <motion.li key={s.title} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }} data-testid={`how-step-${i}`}>
            <span className="h-step-n"><s.icon size={18} aria-hidden="true" /></span>
            <div><small>Step {i + 1}</small><h3>{s.title}</h3><p>{s.text}</p></div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
};

export const LanguagesBand = () => {
  const ref = useRef(null), row = useRef(null);
  const calm = useReducedMotion();
  const [overflow, setOverflow] = useState(0);
  useEffect(() => {
    const measure = () => setOverflow(Math.max(0, row.current.scrollWidth - window.innerWidth));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 30%"] });
  const shift = useTransform(scrollYProgress, [0, 1], [0, -overflow]);
  return (
    <section id="languages" className="h-langs" ref={ref} data-testid="languages-section">
      <motion.div className={`h-langs-row ${calm ? "h-langs-wrap" : ""}`} ref={row} style={calm ? {} : { x: shift }}>
        <span lang="hi">अपनी भाषा में सीखें</span><i /><span lang="mr">तुमच्या भाषेत शिका</span><i /><span>Learn in your language</span>
      </motion.div>
      <motion.p className="h-langs-note" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}>
        Technical words stay in English, the way your textbook says them: <b>current</b>, <b>resistance</b>, <b>binary search</b>.
      </motion.p>
    </section>
  );
};

export const Cta = () => (
  <section className="h-section" data-testid="cta-section">
    <motion.div className="h-cta" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
      <div className="h-cta-orb" aria-hidden="true" />
      <h2>Ready when you are.</h2>
      <p>Open the live tutor, press start and ask your first question.</p>
      <a className="h-btn" href={TUTOR_URL} data-testid="cta-start-learning"><Mic size={18} aria-hidden="true" />Start learning<ArrowRight size={18} aria-hidden="true" /></a>
      <small className="h-privacy"><ShieldCheck size={14} aria-hidden="true" />Speech and questions are sent to Sarvam to transcribe, answer and speak.</small>
    </motion.div>
  </section>
);

export const Footer = () => (
  <footer className="h-footer" data-testid="home-footer">
    <span>Aaroh · voice-first STEM tutor</span>
    <a href={TUTOR_URL} data-testid="footer-open-tutor">Open the live tutor</a>
  </footer>
);
