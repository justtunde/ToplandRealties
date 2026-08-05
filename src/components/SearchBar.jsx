import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { fetchTaxonomies } from "../services";
import "./SearchBar.css";

export default function SearchBar() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [size, setSize] = useState("");
  const [taxonomies, setTaxonomies] = useState({ locations: [], propertyTypes: [], propertyStatuses: [], propertySizes: [] });

  useEffect(() => {
    fetchTaxonomies().then(setTaxonomies);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (type) params.set("type", type);
    if (status) params.set("status", status);
    if (size) params.set("size", size);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <div className="search-bar__field">
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="search-bar__select"
          aria-label="Where"
        >
          <option value="">Where</option>
          {taxonomies.locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div className="search-bar__divider" />

      <div className="search-bar__field">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="search-bar__select"
          aria-label="Type"
        >
          <option value="">Type</option>
          {taxonomies.propertyTypes.map((t) => (
            <option key={t} value={t.toLowerCase()}>{t}</option>
          ))}
        </select>
      </div>

      <div className="search-bar__divider" />

      <div className="search-bar__field">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="search-bar__select"
          aria-label="Status"
        >
          <option value="">Status</option>
          {taxonomies.propertyStatuses.map((s) => (
            <option key={s} value={s.toLowerCase().replace(" ", "-")}>{s}</option>
          ))}
        </select>
      </div>

      <div className="search-bar__divider" />
      
      <div className="search-bar__field">
        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="search-bar__select"
          aria-label="Size"
        >
          <option value="">Size</option>
          {taxonomies.propertySizes.map((sz, i) => (
            <option key={sz} value={i + 1}>{sz}</option>
          ))}
        </select>
      </div>

      <button type="submit" className="search-bar__btn">
        <Search size={20} />
        <span>Search</span>
      </button>
    </form>
  );
}
