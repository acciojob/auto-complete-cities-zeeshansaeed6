import React, { useState } from "react";
import './../styles/App.css';

const cities = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Ahmedabad", "Chennai", "Kolkata", "Pune", "Jaipur", "Jabalpur", "Vijayawada", "Jalandhar", "Lucknow", "Kanpur", "Nagpur", "Indore", "Bhopal", "Patna", "Surat", "Vadodara"];

const Autocomplete = ({ suggestions }) => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const matches = suggestions.filter((city) => city.toLowerCase().includes(query.toLowerCase()));

  const handleChange = (e) => {
    setQuery(e.target.value);
    setOpen(true);
  };

  const handleSelect = (city) => {
    setQuery(city);
    setOpen(false);
  };

  return (
    <div>
      <label htmlFor="city">Search cities of India:</label>
      <input id="city" type="text" value={query} onChange={handleChange} autoComplete="off" />
      {open && query && (
        <ul>
          {matches.map((city) => (
            <li key={city} onClick={() => handleSelect(city)}>{city}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

const App = () => {
  return (
    <div>
      <Autocomplete suggestions={cities} />
    </div>
  )
}

export default App
