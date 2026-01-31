import './App.css';
import StickyNote from  './StickyNote';
import affirmations from './affirmations';
import {getDailyAffirmations} from './utils';

function App() {
  // Get today's affirmations (will be the same all day)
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
          />
        ))}
      </div>
    </div>
  );
}

export default App;