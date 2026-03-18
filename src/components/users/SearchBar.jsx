import { useEffect, useState } from "react";

function SearchBar({ setSearch }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(value);
    }, 300);

    return () => clearTimeout(timer);
  }, [value]);

  return (
    <input
      placeholder="Search user..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

export default SearchBar;