import './App.css';
import StickyNote from './StickyNote';
import affirmations from './affirmations';
import { getDailyAffirmations } from './utils';

function App() {
  // Get today's affirmations
  const dailyNotes = getDailyAffirmations(affirmations, 8);
  
  // Format today's date for display
  const today = new Date();
  const dateString = today.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  return (
    <div className="App">
      <header className="header">
        <h1>Daily Affirmation Board</h1>
        <p className="subtitle" aria-label="Tagline">Fresh encouragement, every day ☀️</p>
        <p className="date-display" aria-label="Current date">{dateString}</p>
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

      <footer className="footer">
        <p>New affirmations daily • For educational and motivational purposes </p>
      </footer>
    </div>
  );
}

// Generate consistent rotation for each note position
function getRotation(index) {
  const rotations = [-3, 2, -1, 3, -2, 1, -4, 2];
  return rotations[index % rotations.length];
}

export default App;