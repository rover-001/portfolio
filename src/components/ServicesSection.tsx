import { motion } from "framer-motion";
import { ABOUT_CAPABILITIES } from "@/data/portfolio";
import ShinyText from "./ShinyText/ShinyText";

export default function ServicesSection() {
  return (
    <section id="services" className="services-section" aria-label="Services">
      <div className="exhibition-container">
        <motion.div
          className="section-label-wrap"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <ShinyText
            text="Services"
            color="#8a8a93"
            shineColor="#ffffff"
            speed={3.2}
            className="section-shiny-label"
          />
        </motion.div>

        <div className="about-capabilities services-grid">
          {ABOUT_CAPABILITIES.map((item, idx) => (
            <motion.article
              key={item.index}
              className="about-capability-item"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                type: "spring",
                stiffness: 230,
                damping: 20,
                delay: idx * 0.06,
              }}
            >
              <span className="about-capability-index tabular">{item.index}.</span>
              <h2 className="about-capability-title">{item.title}</h2>
              <p className="about-capability-desc">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
