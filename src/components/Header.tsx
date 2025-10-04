import React from 'react';
import '../Styles/Header.css';

const categories = [
  'action-adventure',
  'comedy',
  'drama',
  'horror',
  'romance',
  'animation'
];

type HeaderProps = {
  onChangeCategory: (category: string) => void;
};

export default function Header({ onChangeCategory }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="brand">CineReact 🎬</div>
      <nav className="category-nav">
        {categories.map(cat => (
          <button
            key={cat}
            className="cat-btn"
            onClick={() => onChangeCategory(cat)}
          >
            {cat.replace('-', ' ')}
          </button>
        ))}
      </nav>
    </header>
  );
}
