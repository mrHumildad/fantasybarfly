import React, { useState } from 'react';

const StatDistribution = ({ player, stats, setStats, onStart }) => {
  const [points, setPoints] = useState(5);

  const handleAdd = (attr) => {
    if (points > 0) {
      setStats({ ...stats, [attr]: stats[attr] + 1 });
      setPoints(points - 1);
    }
  };

  const handleRemove = (attr) => {
    if (stats[attr] > 2) {
      setStats({ ...stats, [attr]: stats[attr] - 1 });
      setPoints(points + 1);
    }
  };

  return (
    <div className="stat-distribution-container">
      <h2>Distribuye tus últimos puntos</h2>
      <p>
        {player.name
          ? `${player.name}, el ${player.race.toLowerCase()} ${player.background.toLowerCase()},`
          : 'Tu personaje'}{' '}
        tiene {points} puntos restantes.
      </p>

      <div className="stats-table">
        {Object.entries(stats).map(([key, value]) => (
          <div key={key} className="stat-row">
            <span className="stat-name">{key}</span>
            <div className="stat-controls">
              <button onClick={() => handleRemove(key)}>-</button>
              <span className="stat-value">{value}</span>
              <button onClick={() => handleAdd(key)}>+</button>
            </div>
          </div>
        ))}
      </div>

      <p className="remaining-points">
        Puntos restantes: <strong>{points}</strong>
      </p>

      {points === 0 && (
        <button className="btn-start" onClick={onStart}>
          🍺 ¡Empezar la borrachera!
        </button>
      )}
    </div>
  );
};

export default StatDistribution;
