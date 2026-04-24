import React from 'react';

function Result({ result, correctAnswer, onReset }) {
  return (
    <div className={`result-container ${result}`}>
      {result === 'correct' ? (
        <div className="correct-answer">
          <h2>¡Felicidades!</h2>
          <p>Has adivinado correctamente. El personaje era {correctAnswer}.</p>
        </div>
      ) : (
        <div className="incorrect-answer">
          <h2>¡Incorrecto!</h2>
          <p>El personaje correcto era {correctAnswer}.</p>
        </div>
      )}
      <button onClick={onReset} className="reset-button">
        Jugar de nuevo
      </button>
    </div>
  );
}

export default Result;