import { useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { fetchTestimonials } from "../services";
import "./Testimonials.css";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials().then((data) => {
      setTestimonials(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (testimonials.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials]);

  const goTo = (index) => setCurrent(index);
  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c + 1) % testimonials.length);

  if (loading) return <section className="testimonials section"><div className="container"><p>Loading testimonials...</p></div></section>;
  if (testimonials.length === 0) return null;

  return (
    <section className="testimonials section">
      <div className="container">
        <div className="section-header">
          <div className="gold-line" />
          <h2>What Our Clients Say</h2>
          <p>Trusted by Nigeria's most discerning property buyers</p>
        </div>

        <div className="testimonials__carousel">
          <button className="testimonials__arrow testimonials__arrow--left" onClick={prev} aria-label="Previous testimonial">
            <ChevronLeft size={24} />
          </button>

          <div className="testimonials__track">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                className="testimonials__slide"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
              >
                <div className="testimonials__quote-icon">
                  <Quote size={40} />
                </div>
                <div className="testimonials__stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="testimonials__text">
                  "{testimonials[current]?.quote}"
                </blockquote>
                <div className="testimonials__author">
                  <img
                    src={testimonials[current]?.avatar}
                    alt={testimonials[current]?.name}
                    className="testimonials__avatar"
                  />
                  <div>
                    <strong className="testimonials__name">
                      {testimonials[current]?.name}
                    </strong>
                    <span className="testimonials__role">
                      {testimonials[current]?.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button className="testimonials__arrow testimonials__arrow--right" onClick={next} aria-label="Next testimonial">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${i === current ? "testimonials__dot--active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
