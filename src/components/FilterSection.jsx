import React, { useState } from "react";

const FilterSection = ({ handleFilter }) => {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleMinChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setMinPrice(value);
  };

  const handleMaxChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setMaxPrice(value);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    handleFilter(minPrice, maxPrice);
  };

  return (
    <div className="mx-2 border rounded p-2">
      <div>
        <p className="font-semibold">Price Range</p>

        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-2"
        >
          <input
            type="text"
            placeholder="$ Min"
            value={minPrice}
            onChange={handleMinChange}
            className="border rounded px-2 py-1 w-full"
          />

          <input
            type="text"
            placeholder="$ Max"
            value={maxPrice}
            onChange={handleMaxChange}
            className="border rounded px-2 py-1 w-full"
          />

          <button
            type="submit"
            className="bg-amber-200 px-3 py-1 rounded w-full sm:w-auto"
          >
            Search
          </button>
        </form>
      </div>
    </div>
  );
};

export default FilterSection;