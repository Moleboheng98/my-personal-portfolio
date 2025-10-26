import React from 'react';
//import './Skills.css';

function Skills() {
  return (
    <section id="skills" className="skills">
      <h2>My Skills</h2>
      <div className="skills-grid">
        <div className="skill-item">
          <img src="https://img.icons8.com/color/64/html-5.png" alt="HTML5" />
          <span>HTML5</span>
        </div>
        <div className="skill-item">
          <img src="https://img.icons8.com/color/64/react-native.png" alt="React.js" />
          <span>React.js</span>
        </div>
        <div className="skill-item">
          <img src="https://img.icons8.com/color/64/css3.png" alt="CSS3" />
          <span>CSS3</span>
        </div>
        <div className="skill-item">
          <img src="https://img.icons8.com/color/64/javascript.png" alt="JavaScript" />
          <span>JavaScript</span>
        </div>
        <div className="skill-item">
          <img src="https://img.icons8.com/color/64/git.png" alt="Git" />
          <span>Git</span>
        </div>
        <div className="skill-item">
          <img src="https://img.icons8.com/ios-filled/64/github.png" alt="GitHub" />
          <span>GitHub</span>
        </div>
        <div className="skill-item">
          <img src="https://img.icons8.com/color/64/sql.png" alt="SQL" />
          <span>SQL</span>
        </div>
        <div className="skill-item">
          <img src="https://img.icons8.com/color/64/power-bi.png" alt="Power BI" />
          <span>Power BI</span>
        </div>
      </div>
    </section>
  );
}

export default Skills;
