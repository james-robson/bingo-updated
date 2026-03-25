import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../App';

it('renders without crashing', () => {
  render(<App />);
});

it('renders the play button', () => {
  render(<App />);
  expect(screen.getByText('PLAY')).toBeInTheDocument();
});

it('renders the tickets heading', () => {
  render(<App />);
  expect(screen.getByText('Tickets')).toBeInTheDocument();
});
