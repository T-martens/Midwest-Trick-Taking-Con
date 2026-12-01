import React from 'react';
import { content } from '../../content';
import './Activities.scss';

const Activities: React.FC = () => (
  <section className="Activities" id="activities" aria-labelledby="activities-title">
    <div className="Activities-inner container">
      <h2 id="activities-title">How you&rsquo;ll spend the weekend</h2>
      <ul className="Activities-list">
        {content.activities.map((activity) => (
          <li key={activity.title} className="Activities-item">
            <h3 className="Activities-title">{activity.title}</h3>
            <p>{activity.description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Activities;
