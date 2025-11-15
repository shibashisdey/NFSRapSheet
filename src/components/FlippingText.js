import React, { useState, useEffect } from 'react';
import './FlippingText.css';

const FlippingText = () => {
  const [text, setText] = useState('SHIBASHIS DEY');

  useEffect(() => {
    const interval = setInterval(() => {
      setText(prevText => (prevText === 'SHIBASHIS DEY' ? 'RESUME' : 'SHIBASHIS DEY'));
    }, 3000); // Change text every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flipping-text-container">
      <div className="flipping-text">
        <div className="face front">{text}</div>
        <div className="face back">{text === 'SHIBASHIS DEY' ? 'RESUME' : 'SHIBASHIS DEY'}</div>
      </div>
    </div>
  );
};

export default FlippingText;
