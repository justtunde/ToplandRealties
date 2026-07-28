import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Calendar,
  ChevronLeft,
  Check,
  Share2,
  Heart,
} from "lucide-react";
import ContactForm from "../components/ContactForm";
import { DetailSkeleton } from "../components/LoadingSkeleton";
import { fetchPropertyById } from "../services";
import { formatPrice } from "../data/properties";
import "./PropertyDetails.css";

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setLoading(true);
    fetchPropertyById(id).then((data) => {
      setProperty(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <main className="detail-page">
        <div className="detail-page__header">
          <div className="container" />
        </div>
        <div className="container section">
          <DetailSkeleton />
        </div>
      </main>
    );
  }

  if (!property) {
    return (
      <main className="detail-page">
        <div className="detail-page__header">
          <div className="container" />
        </div>
        <div className="container section" style={{ textAlign: "center" }}>
          <h2>Property Not Found</h2>
          <p style={{ color: "var(--color-gray-500)", margin: "1rem 0 2rem" }}>
            The property you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/listings" className="btn btn-primary">
            Browse Properties
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="detail-page">
      {/* Header */}
      <div className="detail-page__header">
        <div className="container">
          <Link to="/listings" className="detail-page__back">
            <ChevronLeft size={18} />
            Back to Listings
          </Link>
        </div>
      </div>

      {/* Gallery */}
      <section className="detail-gallery container">
        <motion.div
          className="detail-gallery__main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src={property.images[activeImage]}
            alt={`${property.title} - Image ${activeImage + 1}`}
            className="detail-gallery__main-image"
          />
        </motion.div>
        <div className="detail-gallery__thumbs">
          {property.images.map((img, i) => (
            <button
              key={i}
              className={`detail-gallery__thumb ${
                i === activeImage ? "detail-gallery__thumb--active" : ""
              }`}
              onClick={() => setActiveImage(i)}
            >
              <img src={img} alt={`Thumbnail ${i + 1}`} />
            </button>
          ))}
        </div>
      </section>

      {/* Content */}
      <section className="detail-content container section">
        <div className="detail-content__layout">
          {/* Main Info */}
          <div className="detail-content__main">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="detail-content__top">
                <div>
                  <span className="detail-content__type">{property.type}</span>
                  <h1 className="detail-content__title">{property.title}</h1>
                  <div className="detail-content__location">
                    <MapPin size={16} />
                    <span>{property.location}</span>
                  </div>
                </div>
                <div className="detail-content__price-wrap">
                  <span className="detail-content__price">
                    {formatPrice(property.price)}
                  </span>
                  <div className="detail-content__actions">
                    <button className="detail-content__action-btn" aria-label="Share">
                      <Share2 size={18} />
                    </button>
                    <button className="detail-content__action-btn" aria-label="Save">
                      <Heart size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="detail-stats">
                <div className="detail-stats__item">
                  <BedDouble size={20} />
                  <div>
                    <strong>{property.bedrooms}</strong>
                    <span>Bedrooms</span>
                  </div>
                </div>
                <div className="detail-stats__item">
                  <Bath size={20} />
                  <div>
                    <strong>{property.bathrooms}</strong>
                    <span>Bathrooms</span>
                  </div>
                </div>
                <div className="detail-stats__item">
                  <Maximize size={20} />
                  <div>
                    <strong>{property.size}</strong>
                    <span>sqm</span>
                  </div>
                </div>
                <div className="detail-stats__item">
                  <Calendar size={20} />
                  <div>
                    <strong>{new Date(property.createdAt).getFullYear()}</strong>
                    <span>Listed</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="detail-description">
                <h2>About This Property</h2>
                <p>{property.description}</p>
              </div>

              {/* Amenities */}
              <div className="detail-amenities">
                <h2>Amenities & Features</h2>
                <div className="detail-amenities__grid">
                  {property.amenities.map((amenity) => (
                    <div key={amenity} className="detail-amenities__item">
                      <Check size={16} />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar — Agent Contact */}
          <aside className="detail-content__sidebar">
            <motion.div
              className="detail-sidebar-card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="detail-sidebar-card__header">
                <h3>Interested in This Property?</h3>
                <p>
                  Contact our agent for a private viewing or more information.
                </p>
              </div>
              {property.agent && (
                <div className="detail-sidebar-card__agent">
                  <div className="detail-sidebar-card__agent-info">
                    <strong>{property.agent.name}</strong>
                    <span>{property.agent.phone}</span>
                    <span>{property.agent.email}</span>
                  </div>
                </div>
              )}
              <ContactForm
                propertyId={property.id}
                propertyTitle={property.title}
              />
            </motion.div>
          </aside>
        </div>
      </section>
    </main>
  );
}
