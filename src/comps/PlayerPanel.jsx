import React from 'react';

const PlayerPanel = ({player}) => {
  console.log("Rendering PlayerPanel:", player);
  return (
    <div className='player-panel'>
      <span className="player-name">{player.name}</span>
      <span className="player-age">{player.age}</span>
      <span className="player-sex">{player.sex}</span>
      <span className="player-race">{player.race}</span>
      <span className="player-background">{player.background}</span>
    </div>
  );
}

export default PlayerPanel;
