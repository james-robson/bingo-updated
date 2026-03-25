import React, { useState, useEffect, useCallback, useRef } from 'react';

import TicketContainer from './components/TicketContainer';

import logo from './logo.png';
import './App.css';
import constants from './constants';

/**
 * Inserts empty spaces into ticket row data based on the column limits
 * for a ticket.
 */
function addBlankSpaces(row) {
  const columnRanges = constants.COLUMN_RANGES;
  const rowWithSpaces = [];
  for (let i = 0; i < columnRanges.length; i++) {
    if (row[0] <= columnRanges[i]) {
      rowWithSpaces.push(row.shift());
    } else {
      rowWithSpaces.push('');
    }
  }
  return rowWithSpaces;
}

function parseTickets() {
  let numberPairs = constants.INPUT_STRING.match(/(..?)/g).map(function (number) {
    return parseInt(number, 10).toString();
  });

  const fullTickets = [];
  while (numberPairs.length) {
    fullTickets.push(numberPairs.splice(0, constants.TICKET_SIZE));
  }

  const ticketsWithRows = [];
  for (let ticketCount = 0; ticketCount < fullTickets.length; ticketCount++) {
    const ticketRowData = [];
    while (fullTickets[ticketCount].length) {
      const row = fullTickets[ticketCount].splice(0, constants.ROW_SIZE);
      ticketRowData.push(addBlankSpaces(row));
    }
    ticketsWithRows.push(ticketRowData);
  }
  return ticketsWithRows;
}

const initialTickets = parseTickets();

function App() {
  const [tickets] = useState(initialTickets);
  const [calledNumbers, setCalledNumbers] = useState([]);
  const [playing, setPlaying] = useState(false);
  const ballsRemainingRef = useRef(constants.ALL_BALLS.slice());

  const drawBall = useCallback(() => {
    const balls = ballsRemainingRef.current;
    if (balls.length === 0) return;
    const ball = balls.splice(Math.random() * balls.length | 0, 1)[0];
    setCalledNumbers(prev => [ball, ...prev]);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(drawBall, constants.CALLER_TIMEOUT);
    return () => clearInterval(id);
  }, [playing, drawBall]);

  const handlePlayClick = () => setPlaying(true);

  const ballsToCall = constants.ALL_BALLS.slice();

  const playArea = playing ? (
    <div className="play-area">
      <div className="play-area-call">
        <div><span className="text-lg">Call:</span></div>
        <div className="called-number-lg"><span className="text-lg">{calledNumbers[0]}</span></div>
      </div>
      <div className="called-number-list">
        <div className="ball-grid">
          {ballsToCall.map(function (number, index) {
            return (
              <div
                className={'number ' + (calledNumbers.includes(number) ? 'called-number' : '')}
                key={index}
              >
                {number}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  ) : (
    <div className="play-area play-area-start">
      <button onClick={handlePlayClick} className="play-button">
        <span className="text-lg">PLAY</span>
      </button>
    </div>
  );

  return (
    <div className="App">
      <div className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
      </div>

      <div className="main-content">
        {playArea}

        <div>
          <TicketContainer tickets={tickets} calledNumbers={calledNumbers} />
        </div>
      </div>
    </div>
  );
}

export default App;
