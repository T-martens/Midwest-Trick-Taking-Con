import React from 'react';
import { content, linkProps, libraryWide } from '../../content';
import './Activities.scss';

const src = (width: number) => `/images/library/${libraryWide.file}-${width}.webp`;

const Activities: React.FC = () => (
  <section className="Activities" id="activities" aria-labelledby="activities-title">
    <div className="SectionSplit container">
      <h2 id="activities-title">How you&rsquo;ll spend the weekend</h2>
      <ul className="Rows">
        {content.activities.map((activity, i) => (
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
            {i === 0 && (
              <div className="Activities-media">
                <img
                  className="Library-photo"
                  src={src(800)}
                  srcSet={`${src(800)} 800w, ${src(1200)} 1200w, ${src(1600)} 1600w`}
                  sizes="(min-width: 90rem) 54rem, (min-width: 60rem) calc(66.7vw - 107px), calc(100vw - 32px)"
                  width={libraryWide.width}
                  height={libraryWide.height}
                  alt={libraryWide.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Activities;
