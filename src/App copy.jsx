import { useState } from 'react'
import './App.css'
import MainMenu from './comps/MainMenu.jsx'
import NewGame from './comps/NewGame.jsx'
import Game from './comps/Game.jsx'
import logo from './assets/logo.png'
import{ generateCapital} from './locics/city.js'
const App = () => {
  const [player, setPlayer ] = useState(null);
  const [city, setCity ] = useState(generateCapital(5));
  const [game, setGame ] = useState(null);
  const [page, setPage ] = useState('intro');
  return (
    <>
      {page === 'intro' && (
        <div className="intro">
          <img src={logo} alt="Fantasy Barfly Logo" className="logo" onClick={() => setPage('main-menu')}/>
        </div>
      )}
      {page === 'main-menu' && (
        <MainMenu setPage={setPage} setCity={setCity} setPlayer={setPlayer}/>
      )}
      {page === 'new-game' && (  
        <NewGame setPage={setPage} setPlayer={setPlayer} setCity={setCity} setGame={setGame}/>
      )}
      {page === 'game' && (
        <Game player={player} setPlayer={setPlayer} city={city} setCity={setCity} game={game} setPage={setPage} setGame={setGame}/>
      )}
    </>
  )
}

export default App
