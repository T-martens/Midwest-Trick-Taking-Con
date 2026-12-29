import React from 'react';
import { content, dates, linkProps, registerHref } from '../../content';
import './Hero.scss';

const Hero: React.FC = () => (
  <section className="Hero" id="top" aria-labelledby="hero-title">
    <div className="Hero-ground" aria-hidden="true" />
    <div className="Hero-inner container">
      <div className="Hero-text">
        <h1 id="hero-title" className="Hero-title">
          <span className="Hero-titleLine">Three days of</span>{' '}
          <span className="Hero-titleLine">trick-taking</span>{' '}
          <span className="Hero-titleLine">in Minneapolis</span>
        </h1>
        <p className="lead Hero-lead">
          The inaugural Midwest convention for trick-taking, climbing and shedding card games.
        </p>
      </div>

      <div className="Hero-hand">
        <div className="Hero-card">
          <dl className="Hero-facts">
            <div>
              <dt>When</dt>
              <dd className="Hero-fact">
                <time dateTime={content.dates.start}>{dates.from}</time> to{' '}
                <time dateTime={content.dates.end}>{dates.to}</time>
              </dd>
              <dd>
                {content.dates.days}, {dates.year}
              </dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd className="Hero-fact">{content.venue.street}</dd>
              <dd>{content.venue.city}</dd>
              {content.venue.room && <dd>{content.venue.room}</dd>}
            </div>
            <div>
              <dt>Badge</dt>
              <dd className="Hero-fact">{content.price}</dd>
            </div>
          </dl>
          <div className="Hero-actions">
            <a className="Button Button--primary" {...linkProps(registerHref)}>
              Register
            </a>
            <a className="Button" href="#travel">
              Book the hotel
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
