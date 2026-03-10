import React from 'react';
import Icon from './Icon';

function SearchBar({ value, onChange, onSearch }) {
  return (
    <div className="search-row">
      <div className="input-with-icon">
        <Icon name="search" />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by item name, description, or location"
        />
      </div>
      <button className="btn" onClick={onSearch}>Search</button>
    </div>
  );
}

export default SearchBar;