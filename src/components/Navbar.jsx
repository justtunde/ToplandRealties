import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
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

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <nav className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__container container">
        <Link
          to="/"
          className="navbar__brand navbar__brand--logo"
          aria-label="Topland Realties home"
        >
          <img
            src={logo}
            alt="Topland Realties Limited"
            className="navbar__brand-logo"
          />
        </Link>

        {/* Desktop Links */}
        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`navbar__link ${
                  location.pathname === link.path ? "navbar__link--active" : ""
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <a href="tel:+2348012345678" className="navbar__phone">
            <Phone size={16} />
            <span>+234 801 234 5678</span>
          </a>
          <Link to="/listings" className="btn btn-primary navbar__cta">
            View Properties
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="navbar__toggle"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label={isMobileOpen ? "Close menu" : "Open menu"}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer (rendered into document.body to avoid stacking/context issues) */}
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
                  transition={{ type: "tween", duration: 0.3 }}
                >
                  <div className="navbar__mobile-header">
                    <Link
                      to="/"
                      className="navbar__brand navbar__brand--logo"
                      aria-label="Topland Realties home"
                    >
                      <img
                        src={logo}
                        alt="Topland Realties Limited"
                        className="navbar__brand-logo"
                      />
                    </Link>
                    <button
                      className="navbar__toggle"
                      onClick={() => setIsMobileOpen(false)}
                      aria-label="Close menu"
                    >
                      <X size={24} />
                    </button>
                  </div>
                  <ul className="navbar__mobile-links">
                    {navLinks.map((link, i) => (
                      <motion.li
                        key={link.path}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Link
                          to={link.path}
                          className={`navbar__mobile-link ${
                            location.pathname === link.path
                              ? "navbar__mobile-link--active"
                              : ""
                          }`}
                        >
                          {link.label}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                  <div className="navbar__mobile-footer">
                    <a href="tel:+2348012345678" className="navbar__phone">
                      <Phone size={16} />
                      <span>+234 801 234 5678</span>
                    </a>
                    <Link
                      to="/listings"
                      className="btn btn-primary btn-lg"
                      style={{ width: "100%" }}
                    >
                      View Properties
                    </Link>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </nav>
  );
}
