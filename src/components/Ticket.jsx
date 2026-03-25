import React, { useState, useEffect } from 'react';
import TicketRow from './TicketRow';

import './styles/Ticket.css';

function Ticket({ ticket, calledNumbers }) {
  const [numbersToGo, setNumbersToGo] = useState(5);
  const [line, setLine] = useState(false);
  const [bingo, setBingo] = useState(false);

  useEffect(() => {
    let rowsToGo = 3;
    let minNumbersToGo = 5;

    for (let row = 0; row < ticket.length; row++) {
      let rowNumbersToGo = 5;
      for (let num = 0; num < ticket[row].length; num++) {
        const checkNumber = ticket[row][num];
        if (calledNumbers.includes(parseInt(checkNumber, 10))) {
          rowNumbersToGo -= 1;
        }
      }
      if (rowNumbersToGo === 0) {
        rowsToGo -= 1;
        setLine(true);
      }
      if (rowNumbersToGo < minNumbersToGo) {
        minNumbersToGo = rowNumbersToGo;
      }
    }

    setNumbersToGo(minNumbersToGo);

    if (rowsToGo === 0) {
      setBingo(true);
    }
  }, [ticket, calledNumbers]);

  let prizeText = null;
  if (bingo) {
    prizeText = <span><span className="bingo">BINGO</span></span>;
  } else if (line) {
    prizeText = <span><span className="line">LINE</span></span>;
  } else {
    prizeText = <span><span className="number">{numbersToGo}</span> TO GO </span>;
  }

  return (
    <div className="ticket-wrapper">
      <div className="number-wrapper">
        {ticket.map(function (row, index) {
          return (
            <TicketRow
              key={index}
              row={row}
              calledNumbers={calledNumbers}
            />
          );
        })}
      </div>
      <div className="prize-indicator">
        {prizeText}
      </div>
    </div>
  );
}

export default Ticket;
