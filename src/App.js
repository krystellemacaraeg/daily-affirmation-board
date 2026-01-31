import './App.css';
import StickyNote from './StickyNote';
import affirmations from './affirmations';

function App() {
  // Get a mix of colors for testing (2 from each color group)
  const testNotes = [
    affirmations[0],  // Yellow
    affirmations[1],  // Yellow
    affirmations[8],  // Green
    affirmations[9],  // Green
    affirmations[16], // Pink
    affirmations[17], // Pink
    affirmations[24], // Purple
    affirmations[25]  // Purple
  ];
  
  return (
    <div className="App">
      <header className="header">
        <h1>Daily Affirmation Board</h1>
        <p className="subtitle">Fresh encouragement, every day ☀️</p>
      </header>
      
      <div className="bulletin-board">
        {testNotes.map((affirmation, index) => (
          <StickyNote 
            key={index}
            text={affirmation.text}
            color={affirmation.color}
          />
        ))}
      </div>
    </div>
  );
}

export default App;