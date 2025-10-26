import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <div className="contact-row">
        <a href="mailto:molebohengmofokeng30@gmail.com" className="contact-link">
          <FontAwesomeIcon icon={faEnvelope} className="contact-icon" />
          Email
        </a>
        <a
          href="https://github.com/Moleboheng98"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <FontAwesomeIcon icon={faGithub} className="contact-icon" />
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/moleboheng-mofokeng"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <FontAwesomeIcon icon={faLinkedin} className="contact-icon" />
          LinkedIn
        </a>
      </div>
    </section>
  );
}

export default Contact;


