import React from 'react';

function CharacterList({ characters }) {
  return (
    <div className="character-list">
      <ul>
        {characters.map(character => (
          <li key={character.id}>{character.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default CharacterList;