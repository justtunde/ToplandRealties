import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./AboutPreview.css";

export default function AboutPreview() {
  return (
    <section className="about-preview section" id="about-preview">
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
            <h2>Founded in 2020, Topland Realties</h2>
            <p>
              Topland Realties Limited is a Real Estate Company with a proven
              track record of excellence in the Nigerian Real Estate market. We
              provide services across the various spectrum of the sector —
              from Property Development and Agency to Property Management.
            </p>
            <p>
              We have helped many Nigerians own their dream homes and apartments
              without any hassles, guided by our founding principle of
              <em> Trust and Integrity </em>
              in every deal we facilitate.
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
              <span className="years">5+</span>
              <span className="text">Years of<br/>Experience</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
