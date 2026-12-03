import React from 'react';
import { content, linkProps, registerHref } from '../../content';
import './Hero.scss';

const Hero: React.FC = () => (
  <section className="Hero" id="top" aria-labelledby="hero-title">
    <div className="Hero-inner container">
      <div className="Hero-text">
        <h1 id="hero-title" className="Hero-title">
          Three days of trick-taking in Minneapolis
        </h1>
        <p className="lead Hero-lead">
          The first annual Midwest convention for trick-taking, climbing and shedding card games.
        </p>
      </div>

      <div className="Hero-hand">
        <div className="Hero-card">
          <dl className="Hero-facts">
            <div>
              <dt>When</dt>
              <dd className="Hero-fact">
                <time dateTime={content.dates.start}>July 23</time> to{' '}
                <time dateTime={content.dates.end}>25</time>
              </dd>
              <dd>{content.dates.days}, 2027</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd className="Hero-fact">{content.venue.street}</dd>
              <dd>{content.venue.city}</dd>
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
            <a className="Button Button--onCard" href="#travel">
              Book the hotel
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
