import React from 'react';
import { content } from '../../content';
import './About.scss';

const About: React.FC = () => (
  <section className="About" id="about" aria-labelledby="about-title">
    <div className="SectionSplit container">
      <h2 id="about-title" className="About-title">
        {content.about.title}
      </h2>
      <div className="About-body">
        {content.about.body.map((paragraph) => (
          <p className="About-paragraph" key={paragraph}>
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  </section>
);

export default About;
