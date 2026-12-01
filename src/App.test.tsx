import React from 'react';
import { render, screen } from '@testing-library/react';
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
