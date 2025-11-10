import './game.css'
import Header from './Header.jsx';
import PlayerPanel from './PlayerPanel.jsx';
import Environment from './Environment.jsx';
import Log from './Log.jsx';
const Game = ({player, city, game, setGame}) => {
  const saveGame = () => {
    const saveData = {
      player,
      city,
    };
    const saveString = JSON.stringify(saveData);
    localStorage.setItem('fantasyBarflySave', saveString);
    alert('Game Saved!');
  };
  return (
    <div className='game'>
      <Header player={player} city={city} game={game}/>
      <PlayerPanel player={player} />
      <Environment city={city} />
      <div className="footer">
        <Log />
        <div className="save-butt" onClick={saveGame}>Save</div>
      </div>
    </div>
  );
}

export default Game;
