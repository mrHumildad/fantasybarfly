import React from 'react';

const Header = ({game}) => {
  return (
    <div className="header">
      <div className="game-title">Fantasy Barfly</div>
      <div className="game-time">Day {game.day}</div>
      <div className="game-time">{game.time}</div>
    </div>
  );
}

export default Header;
