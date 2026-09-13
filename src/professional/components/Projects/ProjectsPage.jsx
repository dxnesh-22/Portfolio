import React, { useState } from 'react';
import ProjectsHero from './ProjectsHero';
import ProjectsFilter from './ProjectsFilter';
import ProjectCard from './ProjectCard';
import { PROJECT_CATEGORIES, PROJECTS } from './projectsData';
import './ProjectsPage.css';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredProjects = activeCategory === 'All Projects'
    ? PROJECTS
    : PROJECTS.filter(p => p.categories.includes(activeCategory));

  return (
    <div className="projects-page-wrapper">
      <div className="projects-container">
        {/* Projects Hero */}
        <ProjectsHero />

        {/* Projects Filters */}
        <ProjectsFilter
          categories={PROJECT_CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Projects Cards Grid */}
        <div className="projects-cards-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <div className="projects-empty-state">
              <span className="empty-state-title">No projects under "{activeCategory}" yet</span>
              <span className="empty-state-subtitle">More projects are in active development. Select "All Projects" to view available work.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
