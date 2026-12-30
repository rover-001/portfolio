import { motion } from "framer-motion";
import { ABOUT_BIO } from "@/data/portfolio";
import BlurText from "./BlurText/BlurText";
import ShinyText from "./ShinyText/ShinyText";

const SHORT_BEATS = [
  {
    label: "Who",
    text: "Founder & CTO building real software from the metal up.",
  },
  {
    label: "Value",
    text: "Speed without shortcuts, architecture built to scale.",
  },
  {
    label: "Craft",
    text: "When a layer gets in the way, I rebuild it.",
  },
  {
    label: "Bet",
    text: "Fast, durable tools always outlast fragile demos.",
  },
];

export default function FounderStory() {
  return (
    <section id="about" className="story-section" aria-label="About">
      <div className="exhibition-container">
        <motion.div
          className="section-label-wrap"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <ShinyText
            text="About"
            color="#8a8a93"
            shineColor="#ffffff"
            speed={3.2}
            className="section-shiny-label"
          />
        </motion.div>

        <div className="story-beats">
          {SHORT_BEATS.map((beat, idx) => (
            <motion.article
              key={beat.label}
              className="story-beat"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 210,
                damping: 20,
                delay: idx * 0.06,
              }}
              whileHover={{ x: 10 }}
            >
              <span className="story-label">{beat.label}</span>
              <h2 className="story-statement">
                <BlurText
                  text={beat.text}
                  animateBy="words"
                  direction="bottom"
                  delay={45}
                  blur={8}
                  distance={20}
                  trigger="view"
                  color="#ffffff"
                />
              </h2>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="about-bio-block"
          initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            type: "spring",
            stiffness: 220,
            damping: 22,
            filter: {
              duration: 0.48,
              ease: [0.16, 1, 0.3, 1],
            },
          }}
        >
          <span className="story-label">Background</span>
          <p className="about-bio-copy">{ABOUT_BIO}</p>
        </motion.div>
      </div>
    </section>
  );
}
