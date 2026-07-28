import { Link } from "react-router-dom";
import { MapPin, BedDouble, Bath, Maximize } from "lucide-react";
import { motion } from "framer-motion";
import { formatPrice } from "../data/properties";
import "./PropertyCard.css";

export default function PropertyCard({ property, index = 0 }) {
  return (
    <motion.div
      className="property-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
    >
      <Link to={`/property/${property.id}`} className="property-card__link">
        <div className="property-card__image-wrap">
          <img
            src={property.images[0]}
            alt={property.title}
            className="property-card__image"
            loading="lazy"
          />
          <div className="property-card__overlay" />
          <span className="property-card__type">{property.type}</span>
          <span className="property-card__price">
            {formatPrice(property.price)}
          </span>
        </div>

        <div className="property-card__content">
          <h3 className="property-card__title">{property.title}</h3>
          <div className="property-card__location">
            <MapPin size={14} />
            <span>{property.location}</span>
          </div>
          <div className="property-card__meta">
            <div className="property-card__meta-item">
              <BedDouble size={16} />
              <span>{property.bedrooms} Beds</span>
            </div>
            <div className="property-card__meta-item">
              <Bath size={16} />
              <span>{property.bathrooms} Baths</span>
            </div>
            <div className="property-card__meta-item">
              <Maximize size={16} />
              <span>{property.size} sqm</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
