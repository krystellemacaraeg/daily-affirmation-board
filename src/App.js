import './App.css';
import StickyNote from './StickyNote';
import affirmations from './affirmations';
import { getDailyAffirmations } from './utils';

function App() {
  // Get today's affirmations
  const dailyNotes = getDailyAffirmations(affirmations, 8);
  
  return (
    <div className="App">
      <header className="header">
        <h1>Daily Affirmation Board</h1>
        <p className="subtitle">Fresh encouragement, every day ☀️</p>
      </header>
      
      <div className="bulletin-board">
        {dailyNotes.map((affirmation, index) => (
          <StickyNote 
            key={index}
            text={affirmation.text}
            color={affirmation.color}
            rotation={getRotation(index)}
          />
        ))}
      </div>
    </div>
  );
}

// Generate consistent rotation for each note position
// Same position always gets same rotation
function getRotation(index) {
  const rotations = [-3, 2, -1, 3, -2, 1, -4, 2];
  return rotations[index % rotations.length];
}

export default App;