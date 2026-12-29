import React from 'react';
import { calendarHref, content, dates, linkProps, mailtoHref } from '../../content';
import './Footer.scss';

// Lets the address break before the @ in a narrow column, not mid-word.
const [mailbox, mailDomain] = content.contactEmail.split('@');

const Footer: React.FC = () => (
  <footer className="Footer">
    <div className="Footer-inner container">
      <div className="Footer-close">
        <h2 className="Footer-title">Put it on your calendar.</h2>
        <dl className="Footer-facts">
          <div className="Footer-fact">
            <dt>When</dt>
            <dd>
              {dates.from} to {dates.to}, {dates.year}
            </dd>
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
                <a className="Link" href={mailtoHref}>
                  {mailbox}
                  <wbr />@{mailDomain}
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
      <p className="Footer-credit">
        <img
          className="Footer-mark"
          src="/images/logo/logo-a-fan.svg"
          alt=""
          width={48}
          height={48}
        />
        <span className="Footer-creditLabel">Logo designed by</span>
        <a className="Link" {...linkProps(content.logoCredit.url)}>
          {content.logoCredit.name}
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;
