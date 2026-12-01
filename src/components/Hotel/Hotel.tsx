import React from 'react';
import { content, linkProps } from '../../content';
import './Hotel.scss';

const Fill: React.FC<{ children: string }> = ({ children }) => (
  <span className="Hotel-fill">{children}</span>
);

const Hotel: React.FC = () => {
  const { name, rate, bookBy, shuttle, blockUrl } = content.hotel;

  return (
    <section className="Hotel" id="hotel" aria-labelledby="hotel-title">
      <div className="Hotel-inner container">
        <div className="Hotel-head">
          <h2 id="hotel-title">Stay in the convention hotel</h2>
          {shuttle && <p className="Hotel-blurb">{shuttle}</p>}
          {blockUrl ? (
            <a className="Button" {...linkProps(blockUrl)}>
              Reserve a room
            </a>
          ) : (
            <p className="Hotel-note">The room block link goes here once booking opens.</p>
          )}
        </div>
        <dl className="Hotel-rows">
          <div className="Hotel-row">
            <dt>Hotel</dt>
            <dd>{name || <Fill>Hotel name to be announced</Fill>}</dd>
          </div>
          <div className="Hotel-row">
            <dt>Address</dt>
            <dd>
              {content.venue.street}, {content.venue.city}
            </dd>
          </div>
          <div className="Hotel-row">
            <dt>Block rate</dt>
            <dd>{rate || <Fill>Rate to be announced</Fill>}</dd>
          </div>
          {bookBy && (
            <div className="Hotel-row">
              <dt>Book by</dt>
              <dd>{bookBy}</dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
};

export default Hotel;
