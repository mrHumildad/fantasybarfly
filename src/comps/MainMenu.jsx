import React from 'react';

const MainMenu = ({ setPage, setPlayer, setCity }) => {
  const handleLoad = () => {
    const saveString = localStorage.getItem('fantasyBarflySave');
    console.log('Loaded save string:', saveString);
    if (!saveString) {
      alert('No saved game found!');
      return;
    }

    try {
      const saveData = JSON.parse(saveString);
      setPlayer(saveData.player);
      setCity(saveData.city);
      setPage('game');
      alert('🍻 Loaded your last drunken session!');
    } catch (error) {
      console.error('Error loading save:', error);
      alert('Save file is corrupted!');
    }
  };

  const handleDelete = () => {
    if (window.confirm('Delete your saved game? This cannot be undone!')) {
      localStorage.removeItem('fantasyBarflySave');
      alert('💀 Save deleted. Back to the bar gutter!');
    }
  };

  return (
    <div className="menu-container">
      <h1 className="menu-title">Fantasy Barfly</h1>
      <div className="menu-buttons">
        <div className="menu-button" onClick={() => setPage('new-game')}>
          🥃 New Game
        </div>
        <div className="menu-button" onClick={handleLoad}>
          🍺 Load Game
        </div>
        <div className="menu-button danger" onClick={handleDelete}>
          💀 Delete Save
        </div>
      </div>
    </div>
  );
};

export default MainMenu;

