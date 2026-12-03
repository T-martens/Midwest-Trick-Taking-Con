import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { content, registerHref } from './content';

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
  ['About', 'Activities', 'Travel'].forEach((label) =>
    expect(inMenu.getByRole('link', { name: label }).getAttribute('href')).toBe(
      `#${label.toLowerCase()}`
    )
  );
  expect(inMenu.getByRole('link', { name: 'Register' }).getAttribute('href')).toBe(registerHref);

  fireEvent.click(inMenu.getByRole('link', { name: 'Travel' }));
  expect(menu.hasAttribute('open')).toBe(false);
});
