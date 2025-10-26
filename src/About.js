import React from 'react';

function About() {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>
      <p>
        I'm Moleboheng Mofokeng, a Business Intelligence Analyst expanding into fullstack software development. With a strong foundation in data analytics and a growing passion for building interactive web applications, I thrive at the intersection of data, design, and user experience.
      </p>
      <p>
        My interests include building quiz apps, contributing to open-source projects, and exploring how generative AI can enhance real-world applications. I enjoy collaborative coding, refining UI/UX, and presenting polished, professional work that makes an impact.
      </p>
      <p>
        My career goal is to become a versatile fullstack developer who can lead innovative projects, contribute meaningfully to tech teams, and build tools that empower users and businesses alike.
      </p>
      <a
        href="/Moleboheng_Mofokeng_CV.pdf"
        download
        className="download-btn"
      >
        📄 Download My CV
      </a>
    </section>
  );
}

export default About;

