import React from 'react';
import './ProjectsFilter.css';

export default function ProjectsFilter({
  categories = [],
  activeCategory = 'All Projects',
  onSelectCategory
}) {
  return (
    <div className="projects-filter-bar" role="tablist" aria-label="Filter Projects by Category">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`project-filter-pill ${isActive ? 'active' : ''}`}
            onClick={() => onSelectCategory(category)}
          >
            <span className="filter-pill-label">{category}</span>
            {isActive && <div className="filter-active-glow" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}
