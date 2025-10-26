import React from 'react';

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>
      <div className="project-list">
        {/* Kota Menu App */}
        <div className="project-card">
          <h3>Kota Menu App</h3>
          <img
            src="/images/kota-menu-preview.png"
            alt="Kota Menu App"
            className="project-image"
          />
          <p>A vibrant menu app showcasing township-style fast food favorites, built with HTML and CSS.</p>
          <a
            href="https://github.com/Moleboheng98/Kota_Menu"
            target="_blank"
            rel="noopener noreferrer"
            className="github-btn"
          >
            📂 View on GitHub
          </a>
        </div>

        {/* BusTraveller Redesign */}
        <div className="project-card">
          <h3>BusTraveller Redesign</h3>
          <img
            src="/images/bustraveller-preview.png"
            alt="BusTraveller Website"
            className="project-image"
          />
          <p>Enhanced a travel agency site with modern layout, responsive design, and improved user flow.</p>
          <a
            href="https://github.com/Moleboheng98/BusTraveller-1.0.0"
            target="_blank"
            rel="noopener noreferrer"
            className="github-btn"
          >
            📂 View on GitHub
          </a>
        </div>

        {/* Digital Watch */}
        <div className="project-card">
          <h3>Digital Watch</h3>
          <img
            src="/images/digital-watch-preview.png"
            alt="Digital Watch App"
            className="project-image"
          />
          <p>A sleek digital watch interface built with HTML and CSS, featuring real-time updates and minimalist design.</p>
          <a
            href="https://github.com/Moleboheng98/Digital-Watch"
            target="_blank"
            rel="noopener noreferrer"
            className="github-btn"
          >
            📂 View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;


