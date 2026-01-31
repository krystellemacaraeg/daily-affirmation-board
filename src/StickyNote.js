import './StickyNote.css';

function StickyNote(props) {
  return (
    <div 
      className="sticky-note" 
      style={{ 
        backgroundColor: props.color,
        transform: `rotate(${props.rotation}deg)`
      }}
    >
      <p className="affirmation-text">{props.text}</p>
    </div>
  );
}

export default StickyNote;