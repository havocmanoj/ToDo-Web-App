import React, { useState } from 'react';

function ColorChanger() {
  const [backgroundColor, setBackgroundColor] = useState('white'); // Initial background color

  const handleClick = () => {
    // Toggle between two colors, or cycle through an array of colors
    setBackgroundColor(backgroundColor === 'white' ? 'lightblue' : 'white');
  };

  return (
    <div style={{ backgroundColor: backgroundColor, padding: '20px', minHeight: '100vh' }}>
      <button onClick={handleClick}>Change Background Color</button>
      <p>This is some content within the div.</p>
    </div>
  );
}

export default ColorChanger;