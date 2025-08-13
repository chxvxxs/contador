import React from 'react';
import './Countdown.css';

const Countdown = ({ days, hours, minutes, seconds }) => {
  return (
    <div className="countdown-container">
      <div className="countdown-item">
        <span>{days}</span>
        <p>Dias</p>
      </div>
      <div className="countdown-item">
        <span>{hours}</span>
        <p>Horas</p>
      </div>
      <div className="countdown-item">
        <span>{minutes}</span>
        <p>Minutos</p>
      </div>
      <div className="countdown-item">
        <span>{seconds}</span>
        <p>Segundos</p>
      </div>
    </div>
  );
};

export default Countdown;
