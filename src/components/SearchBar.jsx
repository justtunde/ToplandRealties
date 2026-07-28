import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, DollarSign } from "lucide-react";
import { locations } from "../data/properties";
import "./SearchBar.css";

export default function SearchBar() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <div className="search-bar__field">
        <MapPin size={18} className="search-bar__icon" />
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="search-bar__select"
          aria-label="Select location"
        >
          <option value="">All Locations</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div className="search-bar__divider" />

      <div className="search-bar__field">
        <DollarSign size={18} className="search-bar__icon" />
        <select
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="search-bar__select"
          aria-label="Minimum price"
        >
          <option value="">Min Price</option>
          <option value="50000000">₦50M</option>
          <option value="100000000">₦100M</option>
          <option value="200000000">₦200M</option>
          <option value="300000000">₦300M</option>
          <option value="500000000">₦500M</option>
        </select>
      </div>

      <div className="search-bar__divider" />

      <div className="search-bar__field">
        <DollarSign size={18} className="search-bar__icon" />
        <select
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="search-bar__select"
          aria-label="Maximum price"
        >
          <option value="">Max Price</option>
          <option value="100000000">₦100M</option>
          <option value="200000000">₦200M</option>
          <option value="300000000">₦300M</option>
          <option value="500000000">₦500M</option>
          <option value="1000000000">₦1B</option>
        </select>
      </div>

      <button type="submit" className="search-bar__btn">
        <Search size={20} />
        <span>Search</span>
      </button>
    </form>
  );
}
