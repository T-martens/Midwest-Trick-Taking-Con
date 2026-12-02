import React from 'react';
import { content, linkProps } from '../../content';
import './Activities.scss';

const Activities: React.FC = () => (
  <section className="Activities" id="activities" aria-labelledby="activities-title">
    <div className="SectionSplit container">
      <h2 id="activities-title">How you&rsquo;ll spend the weekend</h2>
      <ul className="Rows">
        {content.activities.map((activity) => (
          <li key={activity.title} className="Rows-item Activities-item">
            <h3 className="Activities-title">{activity.title}</h3>
            <div className="Activities-body">
              <p>{activity.description}</p>
              {'link' in activity && activity.link && (
                <a className="Link" {...linkProps(activity.link)}>
                  {activity.linkLabel}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Activities;
