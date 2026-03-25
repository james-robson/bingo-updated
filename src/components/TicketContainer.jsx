import React from 'react';

import Ticket from './Ticket';

import './styles/TicketContainer.css';

function TicketContainer({ tickets, calledNumbers }) {
  return (
    <div className="ticket-container">
      <div>
        <span className="text-lg">Tickets</span>
      </div>
      {tickets.map(function (ticket, index) {
        return (
          <Ticket
            key={index}
            ticket={ticket}
            calledNumbers={calledNumbers}
          />
        );
      })}
    </div>
  );
}

export default TicketContainer;
