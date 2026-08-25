import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ContactForm from "../components/ContactForm";
import "./Contact.css";

const offices = [
  {
    city: "Lagos (Head Office)",
    address: "23 Julius Osezua Street, Harmony Estate, Gbarada, Ibeju Lekki, Lagos.",
    phone: "+234 811 443 1525  (Whatsapp), +234 803 691 2192.",
    email: "info@topland.com.ng",
    hours: "Mon - Fri: 9:00 AM - 6:00 PM",
  },
  {
    city: "Lagos (Branch)",
    address: " Suite 17, Jortmat plaza, Eleko Junction, Ibeju Lekki, Lagos",
    phone: "+234 803 691 2192",
    email: "info@topland.com.ng",
    hours: "Mon - Fri: 9:00 AM - 6:00 PM",
  },
];

export default function Contact() {
  return (
    <main className="contact-page">
      {/* Header */}
      <section className="contact-page__header">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="contact-page__badge">Get In Touch</span>
            <h1>Contact Us</h1>
            <p>
              We'd love to hear from you. Reach out and let's start your
              luxury property journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-body section">
        <div className="container">
          <div className="contact-body__layout">
            {/* Form */}
            <motion.div
              className="contact-body__form-wrap"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2>Send Us a Message</h2>
              <p className="contact-body__form-desc">
                Fill out the form below and our team will get back to you
                within 24 hours.
              </p>
              <ContactForm />
            </motion.div>

            {/* Info */}
            <motion.div
              className="contact-body__info"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {offices.map((office) => (
                <div key={office.city} className="contact-office-card">
                  <h3>{office.city}</h3>
                  <ul>
                    <li>
                      <MapPin size={16} />
                      <span>{office.address}</span>
                    </li>
                    <li>
                      <Phone size={16} />
                      <a href={`tel:${office.phone.replace(/\s/g, "")}`}>
                        {office.phone}
                      </a>
                    </li>
                    <li>
                      <Mail size={16} />
                      <a href={`mailto:${office.email}`}>{office.email}</a>
                    </li>
                    <li>
                      <Clock size={16} />
                      <span>{office.hours}</span>
                    </li>
                  </ul>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="contact-map">
        <div className="contact-map__placeholder">
          <MapPin size={48} />
          <h3>Our Location</h3>
          <p>23 Julius Osezua Street, Harmony Estate, Gbarada, Ibeju Lekki, Lagos.</p>
          <span className="contact-map__hint">
            Map integration placeholder — add Google Maps or Mapbox here
          </span>
        </div>
      </section>
    </main>
  );
}
