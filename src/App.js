import React, { useState, useEffect } from 'react';
import Countdown from './Countdown';
import './App.css';

function App() {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  function calculateTimeLeft() {
    const difference = +new Date('2026-06-15T23:59:00') - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  }

  const { days, hours, minutes, seconds } = timeLeft;

  return (
    <div className="App">
      <div className="App-content">
        <h1 className="main-title">ADEUS UNICAP</h1>
        {Object.keys(timeLeft).length > 0 ? (
          <Countdown days={days} hours={hours} minutes={minutes} seconds={seconds} />
        ) : (
          <h1 className="end-message">Fim das aulas</h1>
        )}
      </div>
    </div>
  );
}

export default App;
