import React, { useCallback, useEffect, useRef, useState } from 'react';
import { content, linkProps, registerHref } from '../../content';
import './Header.scss';

const sections = [
  { href: '#about', label: 'About' },
  { href: '#activities', label: 'Activities' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#travel', label: 'Travel' },
  { href: '#faq', label: 'FAQ' },
];

const Header: React.FC = () => {
  // Annotated, not `useRef<HTMLDialogElement>(null)`: in a .tsx file Babel parses
  // a generic call as comparisons, so the hook returns `false` under babel-jest.
  const menu: React.RefObject<HTMLDialogElement | null> = useRef(null);
  const [open, setOpen] = useState(false);

  const openMenu = () => menu.current?.showModal();
  const closeMenu = useCallback(() => menu.current?.close(), []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 60rem)');
    const onChange = () => desktop.matches && closeMenu();
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, [closeMenu]);

  return (
    <header className="Header">
      <a className="Header-skip visually-hidden" href="#main">
        Skip to content
      </a>
      <div className="Header-inner container">
        <a
          className="Header-wordmark"
          href="#top"
          translate="no"
          aria-label={`${content.name}, back to top`}
        >
          <img
            className="Header-mark"
            src="/images/logo/logo-a-fan.svg"
            alt=""
            width={40}
            height={40}
          />
          {content.name}
        </a>

        <nav className="Header-nav" aria-label="Main">
          {sections.map(({ href, label }) => (
            <a className="Header-link" href={href} key={href}>
              {label}
            </a>
          ))}
          <a className="Button" {...linkProps(registerHref)}>
            Register
          </a>
        </nav>

        <button
          type="button"
          className="Header-toggle"
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={openMenu}
        >
          <svg className="Header-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M3 7h18M3 12h18M3 17h18" />
          </svg>
          Menu
        </button>
      </div>

      <dialog
        className="Header-menu"
        ref={menu}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onToggle={(event) => setOpen((event.target as HTMLDialogElement).open)}
      >
        <div className="Header-menuInner container">
          <div className="Header-menuBar">
            <span className="Header-wordmark" translate="no">
              <img
                className="Header-mark"
                src="/images/logo/logo-a-fan.svg"
                alt=""
                width={40}
                height={40}
              />
              {content.name}
            </span>
            <button type="button" className="Header-toggle" onClick={closeMenu}>
              <svg className="Header-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
              Close
            </button>
          </div>

          <nav className="Header-menuNav" aria-label="Sections">
            {sections.map(({ href, label }) => (
              <a className="Header-menuLink" href={href} key={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </nav>

          <a className="Button Button--primary" {...linkProps(registerHref)} onClick={closeMenu}>
            Register
          </a>
        </div>
      </dialog>
    </header>
  );
};

export default Header;
