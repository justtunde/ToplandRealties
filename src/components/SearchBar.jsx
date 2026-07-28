import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { locations } from "../data/properties";
import "./SearchBar.css";

export default function SearchBar() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [size, setSize] = useState("");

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
          {locations.map((loc) => (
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
          <option value="house">House</option>
          <option value="apartment">Apartment</option>
          <option value="land">Land</option>
          <option value="commercial">Commercial</option>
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
          <option value="for-sale">For Sale</option>
          <option value="for-rent">For Rent</option>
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
          <option value="1">1+ Beds</option>
          <option value="2">2+ Beds</option>
          <option value="3">3+ Beds</option>
          <option value="4">4+ Beds</option>
          <option value="5">5+ Beds</option>
        </select>
      </div>

      <button type="submit" className="search-bar__btn">
        <Search size={20} />
        <span>Search</span>
      </button>
    </form>
  );
}
