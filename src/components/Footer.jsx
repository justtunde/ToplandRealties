import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageSquare,
  Share2,
  Hash,
  ChevronRight,
} from "lucide-react";
import "./Footer.css";

const quickLinks = [
  { path: "/", label: "Home" },
  { path: "/listings", label: "Properties" },
  { path: "/about", label: "About Us" },
  { path: "/contact", label: "Contact" },
];

const propertyLinks = [
  { path: "/listings?type=Mansion", label: "Mansions" },
  { path: "/listings?type=Villa", label: "Villas" },
  { path: "/listings?type=Penthouse", label: "Penthouses" },
  { path: "/listings?type=Apartment", label: "Apartments" },
];

const socialLinks = [
  { icon: Globe, href: "#", label: "Website" },
  { icon: Hash, href: "#", label: "Twitter" },
  { icon: MessageSquare, href: "#", label: "Instagram" },
  { icon: Share2, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__col footer__col--brand">
            <Link to="/" className="footer__brand">
              <span className="footer__brand-top">Topland</span>
              <span className="footer__brand-bot">Realties</span>
            </Link>
            <p className="footer__desc">
              Nigeria's premier luxury real estate company. We curate the finest
              properties across Lagos, Abuja, and beyond for the most discerning
              clients.
            </p>
            <div className="footer__social">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="footer__social-link"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__list">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer__link">
                    <ChevronRight size={14} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div className="footer__col">
            <h4 className="footer__heading">Property Types</h4>
            <ul className="footer__list">
              {propertyLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer__link">
                    <ChevronRight size={14} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer__col">
            <h4 className="footer__heading">Contact Us</h4>
            <ul className="footer__contact-list">
              <li>
                <MapPin size={16} />
                <span>
                  12A Bourdillon Road,
                  <br />
                  Ikoyi, Lagos, Nigeria
                </span>
              </li>
              <li>
                <Phone size={16} />
                <a href="tel:+2348012345678">+234 801 234 5678</a>
              </li>
              <li>
                <Mail size={16} />
                <a href="mailto:info@toplandrealites.com">
                  info@toplandrealites.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; {new Date().getFullYear()} ToplandRealties. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
