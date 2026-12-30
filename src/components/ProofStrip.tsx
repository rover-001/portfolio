import { motion } from "framer-motion";
import CountUp from "./CountUp/CountUp";

// Collective live totals fetched from Crates.io, npm, GitHub, and GitHub Releases
const STATS = [
  { value: 4805, suffix: "+", separator: ",", label: "Package & release downloads" },
  { value: 72, suffix: "", separator: "", label: "GitHub stars across repos" },
  { value: 30, suffix: "", separator: "", label: "Public repositories" },
  { value: 13, suffix: "", separator: "", label: "Published Rust crates" },
];

export default function ProofStrip() {
  return (
    <section className="proof-strip-section" aria-label="Highlights">
      <div className="exhibition-container">
        <div className="proof-strip proof-strip-standalone">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="proof-item"
              initial={{ opacity: 0, y: 32, scale: 0.9, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 18,
                delay: idx * 0.07,
                filter: {
                  duration: 0.48,
                  ease: [0.16, 1, 0.3, 1],
                  delay: idx * 0.07,
                },
              }}
              whileHover={{ y: -6, scale: 1.03 }}
            >
              <span className="proof-value tabular">
                <CountUp
                  to={stat.value}
                  suffix={stat.suffix}
                  separator={stat.separator}
                  mode="roll"
                  easing="spring"
                  duration={1.35}
                  delay={0.08 + idx * 0.08}
                  replayOnHover
                />
              </span>
              <span className="proof-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
