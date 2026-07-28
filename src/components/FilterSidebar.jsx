import { useState, useEffect } from "react";
import { SlidersHorizontal, X, ChevronDown, ChevronUp } from "lucide-react";
import { fetchTaxonomies } from "../services";
import "./FilterSidebar.css";

export default function FilterSidebar({ filters, onFilterChange, onReset }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [taxonomies, setTaxonomies] = useState({ locations: [], propertyTypes: [] });
  const [openSections, setOpenSections] = useState({
    location: true,
    price: true,
    bedrooms: true,
    type: true,
  });

  useEffect(() => {
    fetchTaxonomies().then(setTaxonomies);
  }, []);

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const handleLocationToggle = (loc) => {
    const current = filters.locations || [];
    const updated = current.includes(loc)
      ? current.filter((l) => l !== loc)
      : [...current, loc];
    handleChange("locations", updated);
  };

  const sidebar = (
    <div className="filter-sidebar__content">
      <div className="filter-sidebar__header">
        <h3>
          <SlidersHorizontal size={18} />
          Filters
        </h3>
        <button className="filter-sidebar__reset" onClick={onReset}>
          Reset All
        </button>
      </div>

      {/* Location */}
      <div className="filter-section">
        <button
          className="filter-section__toggle"
          onClick={() => toggleSection("location")}
        >
          <span>Location</span>
          {openSections.location ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.location && (
          <div className="filter-section__body">
            {taxonomies.locations.map((loc) => (
              <label key={loc} className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={(filters.locations || []).includes(loc)}
                  onChange={() => handleLocationToggle(loc)}
                />
                <span className="filter-checkbox__mark" />
                <span className="filter-checkbox__label">{loc}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="filter-section">
        <button
          className="filter-section__toggle"
          onClick={() => toggleSection("price")}
        >
          <span>Price Range</span>
          {openSections.price ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.price && (
          <div className="filter-section__body">
            <div className="filter-price-row">
              <select
                value={filters.minPrice || ""}
                onChange={(e) => handleChange("minPrice", e.target.value)}
                className="filter-select"
              >
                <option value="">Min Price</option>
                <option value="50000000">₦50M</option>
                <option value="100000000">₦100M</option>
                <option value="200000000">₦200M</option>
                <option value="300000000">₦300M</option>
                <option value="500000000">₦500M</option>
              </select>
              <span className="filter-price-to">to</span>
              <select
                value={filters.maxPrice || ""}
                onChange={(e) => handleChange("maxPrice", e.target.value)}
                className="filter-select"
              >
                <option value="">Max Price</option>
                <option value="100000000">₦100M</option>
                <option value="200000000">₦200M</option>
                <option value="300000000">₦300M</option>
                <option value="500000000">₦500M</option>
                <option value="1000000000">₦1B</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Bedrooms */}
      <div className="filter-section">
        <button
          className="filter-section__toggle"
          onClick={() => toggleSection("bedrooms")}
        >
          <span>Bedrooms</span>
          {openSections.bedrooms ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.bedrooms && (
          <div className="filter-section__body">
            <div className="filter-bed-options">
              {["any", "3", "4", "5", "6", "7+"].map((val) => (
                <button
                  key={val}
                  className={`filter-bed-btn ${
                    (filters.bedrooms || "any") === val ? "filter-bed-btn--active" : ""
                  }`}
                  onClick={() => handleChange("bedrooms", val)}
                >
                  {val === "any" ? "Any" : val}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Property Type */}
      <div className="filter-section">
        <button
          className="filter-section__toggle"
          onClick={() => toggleSection("type")}
        >
          <span>Property Type</span>
          {openSections.type ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {openSections.type && (
          <div className="filter-section__body">
            <select
              value={filters.type || ""}
              onChange={(e) => handleChange("type", e.target.value)}
              className="filter-select"
            >
              <option value="">All Types</option>
              {taxonomies.propertyTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Filter Toggle */}
      <button
        className="filter-mobile-toggle"
        onClick={() => setIsMobileOpen(true)}
      >
        <SlidersHorizontal size={18} />
        Filters
      </button>

      {/* Desktop Sidebar */}
      <aside className="filter-sidebar filter-sidebar--desktop">{sidebar}</aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="filter-mobile-overlay" onClick={() => setIsMobileOpen(false)}>
          <aside
            className="filter-sidebar filter-sidebar--mobile"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="filter-mobile-close"
              onClick={() => setIsMobileOpen(false)}
            >
              <X size={20} />
            </button>
            {sidebar}
            <button
              className="btn btn-primary btn-lg filter-mobile-apply"
              onClick={() => setIsMobileOpen(false)}
            >
              Apply Filters
            </button>
          </aside>
        </div>
      )}
    </>
  );
}
