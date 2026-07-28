import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Award, Users, Building2 } from "lucide-react";
import { fetchStats, fetchAgents } from "../services";
import "./About.css";

const values = [
  {
    icon: Award,
    title: "Excellence",
    desc: "We pursue the highest standards in every property we present and every service we deliver.",
  },
  {
    icon: Heart,
    title: "Integrity",
    desc: "Transparency and honesty form the foundation of every client relationship we build.",
  },
  {
    icon: Users,
    title: "Client-Centric",
    desc: "Your vision drives our search. We listen, understand, and deliver beyond expectations.",
  },
];

function AnimatedCounter({ end, suffix = "", duration = 1800 }) {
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
    const step = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(end * easedProgress));
      if (progress < 1) frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [duration, end, isVisible]);

  return (
    <span ref={counterRef}>
      {displayValue.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export default function About() {
  const [stats, setStats] = useState([]);
  const [team, setTeam] = useState([]);

  useEffect(() => {
    fetchStats().then(setStats);
    fetchAgents().then(setTeam);
  }, []);

  return (
    <main className="about-page">
      {/* Header */}
      <section className="about-page__header">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="about-page__badge">Our Story</span>
            <h1>About ToplandRealties</h1>
            <p>Redefining luxury real estate across Nigeria since 2010</p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="about-story section">
        <div className="container">
          <div className="about-story__layout">
            <motion.div
              className="about-story__image"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
                alt="ToplandRealties office"
              />
              <div className="about-story__image-accent" />
            </motion.div>
            <motion.div
              className="about-story__text"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="gold-line" />
              <h2>Our Journey</h2>
              <p>
                Founded in 2010, ToplandRealties emerged from a simple yet
                ambitious vision: to elevate the standard of luxury real estate
                in Nigeria to match the world's finest.
              </p>
              <p>
                Topland Realties Limited is a Real Estate company in Nigeria that offers various services across the Real Estate Sector. Our services range from: Real Estate Development, Agency, and Property Management etc.
                We're a brand trusted by many, as we've proven ourselves to be a reliable Real Estate Enterprise through our work for both individual and institutional clients.
              </p>
              <p>
                Founded in 2020, Topland has a proven track record of excellence in the Nigerian Real Estate market.
                We have helped many Nigerians own their dream homes and apartments without any hassles. We believe in our founding principles, which revolves around “Trust and Integrity”.
              </p>

              <div className="about-story__stats">
                {stats.length > 0 ? stats.map((stat) => (
                  <div key={stat.id}>
                    <strong>
                      {stat.numericValue != null ? (
                        <AnimatedCounter
                          end={stat.numericValue}
                          suffix={stat.suffix || ""}
                        />
                      ) : (
                        stat.value
                      )}
                    </strong>
                    <span>{stat.label}</span>
                  </div>
                )) : (
                  <p>Loading stats...</p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-mission section">
        <div className="container">
          <div className="about-mission__grid">
            <motion.div
              className="about-mission__card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="about-mission__icon">
                <Target size={32} />
              </div>
              <h3>Our Mission</h3>
              <p>
                To provide an unparalleled luxury real estate experience by
                connecting Nigeria's most discerning buyers with the country's
                finest properties, backed by integrity, expertise, and
                world-class service.
              </p>
            </motion.div>
            <motion.div
              className="about-mission__card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <div className="about-mission__icon">
                <Eye size={32} />
              </div>
              <h3>Our Vision</h3>
              <p>
                To be Africa's most respected luxury real estate brand — known
                globally for curating exceptional properties and delivering
                transformative living experiences that set new benchmarks in
                the industry.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values section">
        <div className="container">
          <div className="section-header">
            <div className="gold-line" />
            <h2>Our Core Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="about-values__grid">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                className="about-values__card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="about-values__icon">
                  <val.icon size={28} />
                </div>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-team section">
        <div className="container">
          <div className="section-header">
            <div className="gold-line" />
            <h2>Meet Our Team</h2>
            <p>The experts behind your luxury experience</p>
          </div>
          <div className="about-team__grid">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                className="about-team__card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="about-team__image">
                  <img src={member.avatar} alt={member.name} />
                </div>
                <h4>{member.name}</h4>
                <span>{member.role}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
