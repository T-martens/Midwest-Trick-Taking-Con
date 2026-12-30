import { readFileSync } from 'fs';
import React from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { calendarHref, content, registerHref } from './content';

test('shows the dates and every Register link goes to registration', () => {
  render(<App />);

  expect(screen.getAllByText(/July 23/).length).toBeGreaterThan(0);
  expect(screen.getAllByText(content.venue.city, { exact: false }).length).toBeGreaterThan(0);

  const registerLinks = screen.getAllByRole('link', { name: 'Register' });
  expect(registerLinks).toHaveLength(2);
  registerLinks.forEach((link) => expect(link.getAttribute('href')).toBe(registerHref));
});

test('the mobile menu opens with the sections and Register, and closes on a link', () => {
  render(<App />);

  const menu = screen.getByRole('dialog', { hidden: true });
  expect(menu.hasAttribute('open')).toBe(false);

  fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
  expect(menu.hasAttribute('open')).toBe(true);

  const inMenu = within(menu);
  ['About', 'Activities', 'Schedule', 'Travel', 'FAQ'].forEach((label) =>
    expect(inMenu.getByRole('link', { name: label }).getAttribute('href')).toBe(
      `#${label.toLowerCase()}`
    )
  );
  expect(inMenu.getByRole('link', { name: 'Register' }).getAttribute('href')).toBe(registerHref);

  fireEvent.click(inMenu.getByRole('link', { name: 'Travel' }));
  expect(menu.hasAttribute('open')).toBe(false);
});

test('FAQ and Sponsors follow the hotel, and both navs link to the FAQ', () => {
  const { container } = render(<App />);
  const ids = [...container.querySelectorAll('main > section')].map((section) => section.id);
  expect(ids.slice(-3)).toEqual(['travel', 'faq', 'sponsors']);
  expect(container.querySelectorAll('nav a[href="#faq"]')).toHaveLength(2);
  content.sponsors.forEach(({ name }) =>
    expect(within(container.querySelector('#sponsors')!).getByText(name)).toBeTruthy()
  );
});

test('the FAQ offers the contact email until it has questions, then lists them', () => {
  const original = content.faq;
  try {
    content.faq = [];
    const { container, unmount } = render(<App />);
    const email = within(container.querySelector('#faq')!).getByRole('link');
    expect(email.getAttribute('href')).toBe(`mailto:${content.contactEmail}`);
    unmount();

    content.faq = [
      { question: 'Sample question?', answer: 'Sample answer.' },
      { question: 'Sample list?', answer: ['First point.', 'Second point.'] },
    ];
    const faq = within(render(<App />).container.querySelector('#faq')!);
    expect(faq.getByRole('heading', { name: 'Sample question?' })).toBeTruthy();
    expect(faq.getByText('Sample answer.').tagName).toBe('P');
    expect(faq.getByText('Second point.').tagName).toBe('LI');
    expect(faq.queryByRole('link')).toBeNull();
  } finally {
    content.faq = original;
  }
});

test('widening past the breakpoint closes an open menu so the page is not left inert', () => {
  const original = window.matchMedia;
  const desktop = {
    matches: false,
    onChange: () => {},
    addEventListener(_: string, fn: () => void) {
      this.onChange = fn;
    },
    removeEventListener: () => {},
  };
  window.matchMedia = (() => desktop) as unknown as typeof window.matchMedia;

  try {
    render(<App />);
    const menu = screen.getByRole('dialog', { hidden: true });
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(menu.hasAttribute('open')).toBe(true);

    desktop.matches = true;
    act(() => desktop.onChange());
    expect(menu.hasAttribute('open')).toBe(false);
  } finally {
    window.matchMedia = original;
  }
});

test('the footer credits the logo designer with a link that opens off-site', () => {
  render(<App />);
  const credit = screen.getByRole('link', { name: content.logoCredit.name });
  expect(credit.getAttribute('href')).toBe(content.logoCredit.url);
  expect(credit.getAttribute('target')).toBe('_blank');
  expect(credit.getAttribute('rel')).toBe('noopener noreferrer');
});

test('the skip link is the first tab stop and lands on <main>', () => {
  const { container } = render(<App />);

  const skip = screen.getByRole('link', { name: 'Skip to content' });
  expect(skip.getAttribute('href')).toBe('#main');

  const focusable = container.querySelectorAll('a[href], button');
  expect(focusable[0]).toBe(skip);
  expect(container.querySelector('#main')?.tagName).toBe('MAIN');
});

test('each crossover day stays bound to the close time it modifies', () => {
  const { container } = render(<App />);

  const closes = container.querySelectorAll('.Schedule-close');
  expect(closes.length).toBe(3);
  expect(closes[0].textContent).toBe('1:00 AM\u00a0Saturday');
  expect(closes[1].textContent).toBe('1:00 AM\u00a0Sunday');
  expect(closes[2].textContent).toBe('3:00 PM');

  container
    .querySelectorAll('.Schedule-crossover')
    .forEach((c) => expect(c.closest('.Schedule-close')).not.toBeNull());
});

test('the hero carries the mark without putting it in the accessibility tree', () => {
  const { container } = render(<App />);
  const hero = container.querySelector('.Hero');
  expect(hero?.querySelector('.Hero-ground')?.getAttribute('aria-hidden')).toBe('true');
  expect(hero?.querySelectorAll('img').length).toBe(0);
  expect(hero?.querySelector('#hero-title')?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
    'Three days of trick-taking in Minneapolis'
  );
});

test('a shared section link scrolls to that section once the page has rendered', () => {
  const scrolledTo: string[] = [];
  const original = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function scrollIntoView() {
    scrolledTo.push(this.id);
  };
  window.location.hash = '#travel';

  try {
    render(<App />);
    expect(scrolledTo).toEqual(['travel']);
  } finally {
    window.location.hash = '';
    Element.prototype.scrollIntoView = original;
  }
});

test('the calendar button downloads the calendar file', () => {
  render(<App />);
  const link = screen.getByRole('link', { name: 'Add to calendar' });
  expect(link.getAttribute('href')).toBe(calendarHref);
  expect(link.getAttribute('download')).toMatch(/\.ics$/);
});

test('the no-JavaScript fallback states the same facts as the page', () => {
  const html = readFileSync('public/index.html', 'utf8');
  const fallback = html.slice(html.indexOf('<noscript>'), html.indexOf('</noscript>'));
  const { street, city } = content.venue;
  [content.name, `${street}, ${city}`, content.price, registerHref, content.contactEmail].forEach(
    (fact) => expect(fallback).toContain(fact)
  );
});
