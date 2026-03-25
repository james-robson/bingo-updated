import React from 'react';

import './styles/TicketNumber.css';

function TicketNumber({ ticketNumber, called }) {
  return (
    <div className={'ticket-number ' + (called ? 'called' : '')}>
      <span>{ticketNumber}</span>
    </div>
  );
}

export default TicketNumber;
