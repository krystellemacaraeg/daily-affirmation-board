import './App.css';
import StickyNote from './StickyNote';

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>Daily Affirmation Board</h1>
        <p className="subtitle">Fresh encouragement, every day ☀️</p>
      </header>
      
      <div className="bulletin-board">
        <StickyNote 
          text="You're doing better than you think!" 
          color="#FFF7AE" 
        />
        
        <StickyNote 
          text="Progress, not perfection." 
          color="#E6F4EA" 
        />
        
        <StickyNote 
          text="Be kind to yourself today." 
          color="#FFE4E6" 
        />
        
        <StickyNote 
          text="Your efforts matter." 
          color="#EDE9FE" 
        />
      </div>
    </div>
  );
}

export default App;