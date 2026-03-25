import React from 'react';

import TicketNumber from './TicketNumber';

function TicketRow({ row, calledNumbers }) {
  return (
    <div className="ticket-row">
      {row.map(function (ticketNumber, index) {
        const called = calledNumbers.includes(parseInt(ticketNumber, 10));
        return (
          <TicketNumber
            key={index}
            ticketNumber={ticketNumber}
            called={called}
          />
        );
      })}
    </div>
  );
}

export default TicketRow;
