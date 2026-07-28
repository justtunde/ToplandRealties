import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./AboutPreview.css";

export default function AboutPreview() {
  return (
    <section className="about-preview section">
      <div className="container">
        <div className="about-preview__layout">
          <motion.div
            className="about-preview__text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="gold-line" />
            <span className="about-preview__subtitle">Our Identity</span>
            <h2>Founded in 2010, Topland Realties</h2>
            <p>
              We emerged from a simple yet ambitious vision: to elevate the
              standard of luxury real estate in Nigeria to match the world's
              finest. We have consistently delivered exceptional properties that
              redefine upscale living.
            </p>
            <p>
              Our success is built on an unwavering commitment to quality,
              transparency, and personalized service. We don't just sell
              properties — we curate lifestyles for the discerning few.
            </p>
            <Link to="/about" className="btn btn-outline">
              Learn More <ArrowRight size={16} />
            </Link>
          </motion.div>
          
          <motion.div
            className="about-preview__images"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80"
              alt="Luxury home interior"
              className="about-preview__img-main"
            />
            <div className="about-preview__experience-badge">
              <span className="years">15+</span>
              <span className="text">Years of<br/>Experience</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
