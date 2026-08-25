import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Users,
  Award,
  Shield,
  Gem,
  Headphones,
} from "lucide-react";
import SearchBar from "../components/SearchBar";
import PropertyCard from "../components/PropertyCard";
import Testimonials from "../components/Testimonials";
import AboutPreview from "../components/AboutPreview";
import BlogPreview from "../components/BlogPreview";
import Newsletter from "../components/Newsletter";
import { PropertyCardSkeleton } from "../components/LoadingSkeleton";
import { fetchAllProperties } from "../services";
import "./Home.css";

const stats = [
  { icon: Building2, value: 100, suffix: "+", label: "Properties Sold" },
  { icon: Users, value: 70, suffix: "+", label: "Happy Clients" },
  { icon: Award, value: 5, suffix: "+", label: "Years Experience" },
];

const features = [
  {
    icon: Shield,
    title: "Real Estate Development",
    desc: "We build affordable luxury homes, while also maintaining a very high standard for all our properties. We stand for quality always.",
  },
  {
    icon: Gem,
    title: "Real Estate Agency",
    desc: "We also help to facilitate the sale, lease or rent of properties owned by other Real Estate companies and individuals that are our partners. We can get you that property you've always wanted.",
  },
  {
    icon: Headphones,
    title: "Property Management",
    desc: "We help owners of both residential and commercial properties manage and maintain their properties, thereby helping to elevate and preserve the market value of their properties.",
  },
  {
    icon: Headphones,
    title: "Real Estate Investment",
    desc: "Whether you're looking to diversify your investment portfolio or you want to build wealth through Real Estate, we help our clients find the right properties suitable for their investment needs.",
  },
];

function AnimatedCounter({ end, prefix = "", suffix = "", duration = 1800 }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const node = counterRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let frameId;
    const startTime = performance.now();
    const startValue = 0;

    const step = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(
        startValue + (end - startValue) * easedProgress,
      );

      setDisplayValue(nextValue);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [duration, end, isVisible]);

  return (
    <span ref={counterRef} className="stats__value">
      {prefix}
      {displayValue.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllProperties().then((data) => {
      setProperties(data);
      setLoading(false);
    });
  }, []);

  const featured = properties.filter((p) => p.featured).slice(0, 6);

  return (
    <main className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero__bg">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
            alt="Luxury property"
            className="hero__bg-image"
          />
          <div className="hero__overlay" />
        </div>
        <div className="hero__content container">
          <motion.div
            className="hero__text"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
            }}
          >
            <motion.span
              className="hero__badge"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
            >
              <Shield size={14} /> Trust &amp; Integrity
            </motion.span>
            <motion.h1
              className="hero__title"
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
              }}
            >
              Discover
              <br />
              <span className="hero__title-gold shimmer-text">Extraordinary</span>
              <br />
              Living Spaces
            </motion.h1>
            <motion.p
              className="hero__subtitle"
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
              }}
            >
              Curating the finest properties across Lagos, Abuja, and beyond.
              Experience luxury living redefined.
            </motion.p>
          </motion.div>
          <motion.div
            className="hero__search"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <SearchBar />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#about-preview"
          className="hero__scroll"
          aria-label="Scroll down"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <span className="hero__scroll-dot" />
        </motion.a>
      </section>

      {/* Location marquee strip */}
      <div className="home-marquee" aria-hidden="true">
        <div className="home-marquee__track">
          {[
            "Lekki",
            "Ikoyi",
            "Victoria Island",
            "Ajah",
            "Banana Island",
            "Oniru",
            "Parkview",
            "Sangotedo",
            "Ibeju Lekki",
            "Ikotun",
          ].concat([
            "Lekki",
            "Ikoyi",
            "Victoria Island",
            "Ajah",
            "Banana Island",
            "Oniru",
            "Parkview",
            "Sangotedo",
            "Ibeju Lekki",
            "Ikotun",
          ]).map((loc, i) => (
            <span key={i} className="home-marquee__item">
              {loc} <span className="home-marquee__sep">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* About Preview / Our Identity */}
      <AboutPreview />

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats__grid">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="stats__item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <stat.icon size={28} className="stats__icon" />
                <AnimatedCounter
                  end={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
                <span className="stats__label">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="featured section">
        <div className="container">
          <div className="section-header">
            <div className="gold-line" />
            <h2>Featured Properties</h2>
            <p>
              Handpicked luxury residences in Nigeria's most prestigious
              locations
            </p>
          </div>

          {loading ? (
            <PropertyCardSkeleton count={6} />
          ) : (
            <div className="featured__grid">
              {featured.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </div>
          )}

          <motion.div
            className="featured__cta"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/listings" className="btn btn-outline btn-lg">
              View All Properties <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us section">
        <div className="container">
          <div className="section-header">
            <div className="gold-line" />
            <h2>What We Do</h2>
            <p>Setting the standard for luxury real estate in Nigeria</p>
          </div>

          <div className="why-us__grid">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="why-us__card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="why-us__icon-wrap">
                  <feature.icon size={28} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Blog Preview */}
      <BlogPreview />

      {/* Newsletter Signup */}
      <Newsletter />

      {/* CTA Section */}
      <section className="cta-banner">
        <div className="cta-banner__bg">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
            alt="Luxury interior"
            className="cta-banner__bg-image"
          />
          <div className="cta-banner__overlay" />
        </div>
        <div className="container cta-banner__content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Find Your Dream Home?</h2>
            <p>
              Let our expert team guide you to the perfect luxury property.
              Schedule a private viewing today.
            </p>
            <div className="cta-banner__buttons">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Contact Us <ArrowRight size={18} />
              </Link>
              <Link to="/listings" className="btn btn-outline btn-lg">
                Browse Properties
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
