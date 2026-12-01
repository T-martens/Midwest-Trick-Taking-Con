import React from 'react';
import { calendarHref, content, mailtoHref } from '../../content';
import './Footer.scss';

const Footer: React.FC = () => (
  <footer className="Footer">
    <div className="Footer-inner container">
      <div className="Footer-close">
        <h2 className="Footer-title">Put it on your calendar.</h2>
        <dl className="Footer-facts">
          <div className="Footer-fact">
            <dt>When</dt>
            <dd>{content.dates.label}</dd>
          </div>
          <div className="Footer-fact">
            <dt>Where</dt>
            <dd>
              {content.venue.street}, {content.venue.city}
            </dd>
          </div>
          <div className="Footer-fact">
            <dt>Badge</dt>
            <dd>{content.price}</dd>
          </div>
          <div className="Footer-fact">
            <dt>Questions</dt>
            <dd>
              {mailtoHref ? (
                <a className="Footer-link" href={mailtoHref}>
                  {content.contactEmail}
                </a>
              ) : (
                <span className="Footer-fill">Contact to be announced</span>
              )}
            </dd>
          </div>
        </dl>
        <a className="Button" href={calendarHref} download="midwest-trick-taking-con-2027.ics">
          Add to calendar
        </a>
      </div>

      <p className="Footer-signoff">See you at the table.</p>
      <p className="Footer-from">The Midwest Trick Taking Con crew, Minneapolis, July 2027</p>
    </div>
  </footer>
);

export default Footer;
