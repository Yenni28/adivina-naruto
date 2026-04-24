import React from 'react';
import './App.css';
import Game from './components/Game';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Adivina el Personaje de Naruto Shippuden</h1>
      </header>
      <main>
        <Game />
      </main>
      <footer>
        <p>Creado con React</p>
      </footer>
    </div>
  );
}

export default App;