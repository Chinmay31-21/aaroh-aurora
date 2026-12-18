import { MotionConfig } from "framer-motion";
import { Ambient } from "./Ambient";
import { Cursor } from "./Cursor";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Marquee, Features, Steps, LanguagesBand, Cta, Footer } from "./Sections";
import "./home.css";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="h-root" data-testid="home-page">
        <Ambient />
        <Cursor />
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <Features />
          <Steps />
          <LanguagesBand />
          <Cta />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
