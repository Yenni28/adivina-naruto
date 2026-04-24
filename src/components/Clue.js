import React from 'react';

function Clue({ clue, clueNumber }) {
  return (
    <div className="clue-container">
      <h3>Pista #{clueNumber}:</h3>
      <p className="clue-text">{clue}</p>
    </div>
  );
}

export default Clue;