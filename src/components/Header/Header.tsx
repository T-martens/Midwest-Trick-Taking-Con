import React from 'react';
import { content, linkProps, registerHref } from '../../content';
import './Header.scss';

const Header: React.FC = () => (
  <header className="Header">
    <div className="Header-inner container">
      <a className="Header-wordmark" href="#top" aria-label={`${content.name}, back to top`}>
        {content.name}
      </a>
      <nav className="Header-nav" aria-label="Main">
        <a className="Header-link" href="#activities">
          Activities
        </a>
        <a className="Header-link" href="#details">
          Location
        </a>
        <a className="Header-link" href="#hotel">
          Hotel
        </a>
        <a className="Button" {...linkProps(registerHref)}>
          Register
        </a>
      </nav>
    </div>
  </header>
);

export default Header;
