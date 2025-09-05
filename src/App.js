import React from 'react';

function App() {
  const dictionary = [
    { word: 'apple', meaning: 'A fruit that is sweet and crisp.' },
    { word: 'banana', meaning: 'A long yellow fruit.' },
    { word: 'cherry', meaning: 'A small, round, red fruit.' },
    { word: 'date', meaning: 'A sweet brown fruit from the date palm.' },
  ];

  return (
    <div>
      <h1>Dictionary</h1>
      <ul>
        {dictionary.map((entry, index) => (
          <li key={index}>
            <strong>{entry.word}:</strong> {entry.meaning}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
