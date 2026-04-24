import React, { useState, useEffect } from 'react';
import CharacterList from './CharacterList';
import Clue from './Clue';
import Result from './Result';
import { characters } from '../data';

function Game() {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [currentClueIndex, setCurrentClueIndex] = useState(0);
  const [userGuess, setUserGuess] = useState('');
  const [gameResult, setGameResult] = useState(null); // null, 'correct', 'incorrect'
  const [gameOver, setGameOver] = useState(false);

  // Seleccionar un personaje aleatorio al iniciar el juego
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * characters.length);
    setSelectedCharacter(characters[randomIndex]);
  }, []);

  const handleNextClue = () => {
    if (currentClueIndex < 4) {
      setCurrentClueIndex(currentClueIndex + 1);
    } else {
      // Si ya mostró las 5 pistas, terminar el juego
      checkAnswer();
    }
  };

  const handleGuessChange = (e) => {
    setUserGuess(e.target.value);
  };

  const handleGuessSubmit = (e) => {
    e.preventDefault();
    checkAnswer();
  };

  const checkAnswer = () => {
    if (userGuess.toLowerCase() === selectedCharacter.name.toLowerCase()) {
      setGameResult('correct');
    } else {
      setGameResult('incorrect');
    }
    setGameOver(true);
  };

  const resetGame = () => {
    const randomIndex = Math.floor(Math.random() * characters.length);
    setSelectedCharacter(characters[randomIndex]);
    setCurrentClueIndex(0);
    setUserGuess('');
    setGameResult(null);
    setGameOver(false);
  };

  if (!selectedCharacter) {
    return <div>Cargando...</div>;
  }

  return (
    <div className="game-container">
      {!gameOver ? (
        <>
          <h2>Adivina el personaje</h2>
          <Clue 
            clue={selectedCharacter.clues[currentClueIndex]} 
            clueNumber={currentClueIndex + 1} 
          />
          
          <form onSubmit={handleGuessSubmit}>
            <input
              type="text"
              value={userGuess}
              onChange={handleGuessChange}
              placeholder="Escribe el nombre del personaje"
              className="guess-input"
            />
            <button type="submit" className="guess-button">
              Adivinar
            </button>
          </form>
          
          {currentClueIndex < 4 && (
            <button onClick={handleNextClue} className="next-clue-button">
              Siguiente pista
            </button>
          )}
          
          <div className="character-list-container">
            <h3>Personajes disponibles:</h3>
            <CharacterList characters={characters} />
          </div>
        </>
      ) : (
        <Result 
          result={gameResult} 
          correctAnswer={selectedCharacter.name} 
          onReset={resetGame} 
        />
      )}
    </div>
  );
}

export default Game;