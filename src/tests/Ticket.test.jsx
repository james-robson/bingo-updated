import React from 'react';
import { render, screen } from '@testing-library/react';
import Ticket from '../components/Ticket';

const ticket = [
  ['1', '', '2', '3', '', '', '4', '5'],
  ['6', '7', '8', '9', '10', '', '', ''],
  ['', '', '11', '12', '13', '14', '15', '']
];

const calledNumbersEmpty = [];
const calledNumbers = [1, 2, 3];

it('renders without crashing when calledNumbers is empty', () => {
  render(<Ticket ticket={ticket} calledNumbers={calledNumbersEmpty} />);
});

it('renders without crashing when calledNumbers has values', () => {
  render(<Ticket ticket={ticket} calledNumbers={calledNumbers} />);
});

it('shows numbers to go when no numbers called', () => {
  render(<Ticket ticket={ticket} calledNumbers={calledNumbersEmpty} />);
  expect(screen.getByText('TO GO')).toBeInTheDocument();
});
