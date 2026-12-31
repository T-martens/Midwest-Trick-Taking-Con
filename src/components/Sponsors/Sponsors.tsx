import React from 'react';
import { content } from '../../content';
import './Sponsors.scss';

const Sponsors: React.FC = () => (
  <section className="Sponsors" id="sponsors" aria-labelledby="sponsors-title">
    <div className="SectionSplit container">
      <h2 id="sponsors-title">Con Sponsors</h2>
      <ul className="Rows">
        {content.sponsors.map(({ name }) => (
          <li key={name} className="Rows-item Sponsors-name">
            {name}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Sponsors;
