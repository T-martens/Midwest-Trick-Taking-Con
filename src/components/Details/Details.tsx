import React from 'react';
import { content, linkProps, mapsUrl } from '../../content';
import './Details.scss';

const Details: React.FC = () => (
  <section className="Details" id="details" aria-labelledby="details-title">
    <div className="Details-inner container">
      <p className="Details-figure" aria-hidden="true">
        23 to 25
      </p>
      <div className="Details-text">
        <h2 id="details-title">Save the last weekend in July</h2>
        <p className="lead Details-when">
          <time dateTime={content.dates.start}>{content.dates.days}</time>, {content.dates.label}
        </p>
        <address className="Details-address">
          {content.venue.street}
          <br />
          {content.venue.city}
        </address>
        <a className="Details-link" {...linkProps(mapsUrl)}>
          Get directions
        </a>
      </div>
    </div>
  </section>
);

export default Details;
