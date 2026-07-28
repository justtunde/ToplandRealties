import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { LayoutGrid, List } from "lucide-react";
import PropertyCard from "../components/PropertyCard";
import FilterSidebar from "../components/FilterSidebar";
import { PropertyCardSkeleton } from "../components/LoadingSkeleton";
import { fetchAllProperties } from "../services";
import "./Listings.css";

const defaultFilters = {
  locations: [],
  minPrice: "",
  maxPrice: "",
  bedrooms: "any",
  type: "",
};

export default function Listings() {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(() => {
    const init = { ...defaultFilters };
    const loc = searchParams.get("location");
    const min = searchParams.get("minPrice");
    const max = searchParams.get("maxPrice");
    const type = searchParams.get("type");
    if (loc) init.locations = [loc];
    if (min) init.minPrice = min;
    if (max) init.maxPrice = max;
    if (type) init.type = type;
    return init;
  });

  useEffect(() => {
    fetchAllProperties().then((data) => {
      setProperties(data);
      setLoading(false);
    });
  }, []);

  const filtered = properties.filter((p) => {
    if (filters.locations.length > 0 && !filters.locations.includes(p.location))
      return false;
    if (filters.minPrice && p.price < Number(filters.minPrice)) return false;
    if (filters.maxPrice && p.price > Number(filters.maxPrice)) return false;
    if (filters.bedrooms && filters.bedrooms !== "any") {
      const target = filters.bedrooms.replace("+", "");
      if (filters.bedrooms.includes("+")) {
        if (p.bedrooms < Number(target)) return false;
      } else {
        if (p.bedrooms !== Number(target)) return false;
      }
    }
    if (filters.type && p.type !== filters.type) return false;
    return true;
  });

  return (
    <main className="listings-page">
      {/* Page Header */}
      <section className="listings-page__header">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="listings-page__badge">Our Portfolio</span>
            <h1>Luxury Properties</h1>
            <p>
              Browse our exclusive collection of premium properties across
              Nigeria
            </p>
          </motion.div>
        </div>
      </section>

      {/* Listings Content */}
      <section className="listings-page__body section">
        <div className="container">
          <div className="listings-page__layout">
            <FilterSidebar
              filters={filters}
              onFilterChange={setFilters}
              onReset={() => setFilters(defaultFilters)}
            />

            <div className="listings-page__main">
              <div className="listings-page__toolbar">
                <span className="listings-page__count">
                  {loading ? "Loading..." : `${filtered.length} properties found`}
                </span>
              </div>

              {loading ? (
                <PropertyCardSkeleton count={6} />
              ) : filtered.length === 0 ? (
                <div className="listings-page__empty">
                  <h3>No properties found</h3>
                  <p>Try adjusting your filters to see more results.</p>
                  <button
                    className="btn btn-outline"
                    onClick={() => setFilters(defaultFilters)}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="listings-page__grid">
                  {filtered.map((property, i) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      index={i}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
