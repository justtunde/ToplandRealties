import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  ChevronRight,
  Camera,
  ThumbsUp,
  AtSign,
  Briefcase,
  ShieldCheck,
} from "lucide-react";
import "./Footer.css";

const quickLinks = [
  { path: "/", label: "Home" },
  { path: "/listings", label: "Properties" },
  { path: "/about", label: "About Us" },
  { path: "/contact", label: "Contact" },
];

const serviceLinks = [
  { path: "/about", label: "Real Estate Development" },
  { path: "/listings?type=Duplex", label: "Real Estate Agency" },
  { path: "/contact", label: "Property Management" },
  { path: "/listings", label: "Real Estate Investment" },
];

const CONTACT = {
  headOffice: [
    "23 Julius Osezua Street, Harmony Estate,",
    "Gbarada, Ibeju Lekki, Lagos.",
  ],
  branch: ["Suite 17, Jortmat Plaza,", "Eleko Junction, Ibeju Lekki, Lagos."],
  phone: "+234 811 443 1525",
  phoneTel: "+2348114431525",
  altPhone: "+234 803 691 2192",
  altPhoneTel: "+2348036912192",
  email: "info@topland.com.ng",
};

const socialLinks = [
  { icon: Camera, href: "https://instagram.com", label: "Instagram" },
  { icon: ThumbsUp, href: "https://facebook.com", label: "Facebook" },
  { icon: AtSign, href: "https://twitter.com", label: "Twitter / X" },
  { icon: Briefcase, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: MessageCircle, href: "https://wa.me/2348114431525", label: "WhatsApp" },
  { icon: Globe, href: "https://topland.com.ng/", label: "Website" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__crest" aria-hidden="true" />

      <div className="footer__top container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__col footer__col--brand">
            <Link to="/" className="footer__brand">
              <span className="footer__brand-top">Topland</span>
              <span className="footer__brand-bot">Realties</span>
            </Link>
            <div className="footer__badge">
              <ShieldCheck size={16} />
              <span>Trust &amp; Integrity</span>
            </div>
            <p className="footer__desc">
              Founded in 2020, Topland Realties Limited is a real estate company
              with a proven track record of excellence — helping Nigerians own
              their dream homes across Property Development, Agency, and
              Property Management.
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
                  <social.icon size={17} />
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

          {/* Our Services */}
          <div className="footer__col">
            <h4 className="footer__heading">Our Services</h4>
            <ul className="footer__list">
              {serviceLinks.map((link) => (
                <li key={link.label}>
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
                  <strong>Head Office:</strong>
                  <br />
                  {CONTACT.headOffice[0]}
                  <br />
                  {CONTACT.headOffice[1]}
                </span>
              </li>
              <li>
                <MapPin size={16} />
                <span>
                  <strong>Branch:</strong>
                  <br />
                  {CONTACT.branch[0]}
                  <br />
                  {CONTACT.branch[1]}
                </span>
              </li>
              <li>
                <Phone size={16} />
                <span>
                  <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phone}</a>
                  <span className="footer__sep"> · </span>
                  <a href={`tel:${CONTACT.altPhoneTel}`}>{CONTACT.altPhone}</a>
                </span>
              </li>
              <li>
                <Mail size={16} />
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; {new Date().getFullYear()} Topland Realties Limited. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
