import React, { useState } from 'react';
import Typewriter from './Typewriter.jsx';
import StatDistribution from './StatDistribution.jsx';

const NewGame = ({ setPage, setPlayer, setCity }) => {
  const [player, setLocalPlayer] = useState({
    name: '',
    sex: '',
    age: '',
    race: '',
    background: '',
  });

  const [stats, setStats] = useState({
    Musculos: 2,
    Nervios: 2,
    Cuerpo: 2,
    Astucia: 2,
    Ojo: 2,
    Labia: 2,
  });

  const [stage, setStage] = useState('intro'); // intro → stat-distribution

  const handleStartGame = () => {
    const fakeCity = { name: 'Capital del Imperio', barrios: [] };
    setCity(fakeCity);
    setPlayer({ ...player, stats });
    setPage('game');
  };

  return (
    <div className="new-game-container">
      {stage === 'intro' && (
        <Typewriter
          player={player}
          setPlayer={setLocalPlayer}
          stats={stats}
          setStats={setStats}
          next={() => setStage('stat-distribution')}
        />
      )}

      {stage === 'stat-distribution' && (
        <StatDistribution
          player={player}
          stats={stats}
          setStats={setStats}
          onStart={handleStartGame}
        />
      )}
    </div>
  );
};

export default NewGame;
