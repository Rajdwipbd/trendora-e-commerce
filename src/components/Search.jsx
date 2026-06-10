import React, { useState } from 'react';

const Search = ({ handleSearch }) => {
  const [text, setText] = useState("");

  const onChange = (e) => {
    const value = e.target.value;
    setText(value);
    handleSearch(value);
  };

  return (
    <input
      type="text"
      value={text}
      onChange={onChange}
      placeholder="Search..."
      className="input input-bordered w-64"
    />
  );
};

export default Search;