/* eslint-disable no-undef */
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Header from './Header';

test('renders site title and navigation', () => {
  render(<Header />);
  // Check title
  expect(screen.getByText(/portfolio/i)).toBeInTheDocument();
  // Check navigation exists
  expect(screen.getByRole('navigation')).toBeVisible();
  // Check links
  expect(screen.getByText(/home/i)).toBeInTheDocument();
  expect(screen.getByText(/projects/i)).toBeInTheDocument();
  expect(screen.getByText(/contact/i)).toBeInTheDocument();
});