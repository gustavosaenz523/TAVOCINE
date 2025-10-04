import React from 'react';

type SearchBarProps = {
  value: string;
  onSearch: (text: string) => void;
};

export default function SearchBar({ value, onSearch }: SearchBarProps) {
  return (
    <div className="searchbar">
      <input
        type="search"
        placeholder="Buscar por título..."
        value={value}
        onChange={e => onSearch(e.target.value)}
      />
    </div>
  );
}
