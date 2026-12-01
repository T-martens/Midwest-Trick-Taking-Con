import React from 'react';
import { content, linkProps, mapsUrl } from '../../content';
import './Details.scss';

const Details: React.FC = () => (
  <section className="Details" id="details" aria-labelledby="details-title">
    <div className="Details-inner container">
      <address className="Details-address">
        {content.venue.street}
        <br />
        {content.venue.city}
      </address>
      <div className="Details-text">
        <h2 id="details-title">Where to find us</h2>
        <p className="lead Details-when">
          <time dateTime={content.dates.start}>{content.dates.days}</time>, {content.dates.label}
        </p>
        <a className="Details-link" {...linkProps(mapsUrl)}>
          Get directions
        </a>
      </div>
    </div>
  </section>
);

export default Details;
