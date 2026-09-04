import "./SearchBar.css";
import { FaSearch, FaTimes } from "react-icons/fa";

function SearchBar({ search, setSearch }) {
  return (
    <div className="search-container">
      <div className="search-box">
        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search destinations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        {search && (
          <button
            className="clear-btn"
            onClick={() => setSearch("")}
          >
            <FaTimes />
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;