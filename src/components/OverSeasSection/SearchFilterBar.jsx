import React from "react";
import { useNavigate } from "react-router-dom";
import "./SearchFilterBar.css";

function SearchFilterBar() {
  const navigate = useNavigate();

  const handleFilterChange = (e) => {
    const value = e.target.value;
    if (!value) return;
    navigate(`/${value}`);
  };

  return (
    <div className="search-filter-wrapper">

    
      <div className="search-input">
        <input type="text" placeholder="Search name...🔍" />
      </div>

      
      <div className="filter-box">
        <button className="filter-btn">
          Filter ⬇
        </button>

        <select className="filter-select" onChange={handleFilterChange}>
          <option value="">Select Option</option>
           <option value="explorer">🏔️ Explorer</option>
          <option value="location">📍 Location</option>
          <option value="weather">☀️ Weather</option>
          <option value="time">⏰ Time</option>
          <option value="user">👨‍✈️ User</option>
          
          
         
        </select>

      </div>

    </div>
  );
}

export default SearchFilterBar;
