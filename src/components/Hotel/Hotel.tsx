import React from 'react';
import { content, linkProps, mapsUrl } from '../../content';
import './Hotel.scss';

const Fill: React.FC<{ children: string }> = ({ children }) => (
  <span className="Hotel-fill">{children}</span>
);

const Hotel: React.FC = () => {
  const { name, rate, bookBy, shuttle, blockUrl } = content.hotel;

  return (
    <section className="Hotel" id="travel" aria-labelledby="travel-title">
      <div className="SectionSplit container">
        <div className="Hotel-head">
          <h2 id="travel-title">Where you’ll stay and play</h2>
          {shuttle && <p className="Hotel-blurb">{shuttle}</p>}
        </div>

        <div className="Hotel-stay">
          <dl className="Rows">
            <div className="Rows-item Rows-item--facts Hotel-row Hotel-row--address">
              <dt>Address</dt>
              <dd>
                <address className="Hotel-address">
                  {content.venue.street}, {content.venue.city}
                </address>
                <a className="Link Hotel-directions" {...linkProps(mapsUrl)}>
                  Get directions
                </a>
              </dd>
            </div>
            <div className="Rows-item Rows-item--facts">
              <dt>Hotel</dt>
              <dd>{name || <Fill>Hotel name to be announced</Fill>}</dd>
            </div>
            <div className="Rows-item Rows-item--facts">
              <dt>Block rate</dt>
              <dd>{rate || <Fill>Rate to be announced</Fill>}</dd>
            </div>
            {bookBy && (
              <div className="Rows-item Rows-item--facts Hotel-row Hotel-row--deadline">
                <dt>Book by</dt>
                <dd>{bookBy}</dd>
              </div>
            )}
          </dl>
          {blockUrl ? (
            <a className="Button" {...linkProps(blockUrl)}>
              Reserve a room
            </a>
          ) : (
            <p className="Hotel-note">The room block link goes here once booking opens.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hotel;
