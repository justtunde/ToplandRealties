import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import logo from "../assets/topland-logo.svg";
import "./Navbar.css";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/listings", label: "Listings" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

// Real business contact info (verified against topland.com.ng)
const CONTACT = {
  phone: "+234 811 443 1525",
  phoneTel: "+2348114431525",
  altPhone: "+234 803 691 2192",
  altPhoneTel: "+2348036912192",
  email: "info@topland.com.ng",
};

function isActive(path, current) {
  return path === "/" ? current === "/" : current.startsWith(path);
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll while drawer open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      {/* ===== Top utility bar (desktop only) ===== */}
      <div className={`utility ${isScrolled ? "utility--hidden" : ""}`}>
        <div className="utility__container container">
          <div className="utility__left">
            <a href={`mailto:${CONTACT.email}`} className="utility__item">
              <Mail size={14} /> {CONTACT.email}
            </a>
          </div>
          <div className="utility__right">
            <a href={`tel:${CONTACT.phoneTel}`} className="utility__item">
              <Phone size={14} /> {CONTACT.phone}
            </a>
            <span className="utility__sep">·</span>
            <a href={`tel:${CONTACT.altPhoneTel}`} className="utility__item">
              {CONTACT.altPhone}
            </a>
          </div>
        </div>
      </div>

      {/* ===== Main navbar ===== */}
      <nav className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
        <div className="navbar__container container">
          {/* Brand / logo — NEVER inside the hamburger/mobile drawer */}
          <Link to="/" className="navbar__brand" aria-label="Topland Realties home">
            <img src={logo} alt="Topland Realty Limited" className="navbar__brand-logo" />
          </Link>

          {/* Desktop links with animated gold underline indicator */}
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.path} className="navbar__link-wrap">
                <Link
                  to={link.path}
                  className={`navbar__link ${isActive(link.path, location.pathname) ? "navbar__link--active" : ""}`}
                >
                  {link.label}
                </Link>
                {isActive(link.path, location.pathname) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="navbar__indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            ))}
          </ul>

          {/* Desktop actions */}
          <div className="navbar__actions">
            <a href={`tel:${CONTACT.phoneTel}`} className="navbar__phone" aria-label={`Call ${CONTACT.phone}`}>
              <Phone size={16} />
              <span>{CONTACT.phone}</span>
            </a>
            <Link to="/listings" className="btn btn-primary navbar__cta">
              View Properties <ArrowRight size={16} />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="navbar__toggle"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* ===== Mobile drawer (logo intentionally NOT included) ===== */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isMobileOpen && (
              <>
                <motion.div
                  className="navbar__overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsMobileOpen(false)}
                />
                <motion.div
                  className="navbar__mobile"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", stiffness: 300, damping: 32 }}
                >
                  <div className="navbar__mobile-head">
                    <span className="navbar__mobile-title">Menu</span>
                    <span className="navbar__mobile-brand">Topland Realty</span>
                  </div>

                  <ul className="navbar__mobile-links">
                    {navLinks.map((link, i) => (
                      <motion.li
                        key={link.path}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + i * 0.07 }}
                      >
                        <Link
                          to={link.path}
                          className={`navbar__mobile-link ${isActive(link.path, location.pathname) ? "navbar__mobile-link--active" : ""}`}
                        >
                          <span>{link.label}</span>
                          <ArrowRight size={18} className="navbar__mobile-arrow" />
                        </Link>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="navbar__mobile-foot">
                    <a href={`mailto:${CONTACT.email}`} className="navbar__mobile-contact">
                      <Mail size={15} /> {CONTACT.email}
                    </a>
                    <a href={`tel:${CONTACT.phoneTel}`} className="navbar__mobile-contact">
                      <Phone size={15} /> {CONTACT.phone}
                    </a>
                    <Link to="/listings" className="btn btn-primary btn-lg" style={{ width: "100%" }}>
                      View Properties <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
