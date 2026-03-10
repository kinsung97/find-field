import React from 'react';
import './SportTypeSelector.css';

const sportTypes = [
  { id: 'basketball', name: '篮球', icon: '🏀', keyword: '篮球场' },
  { id: 'badminton', name: '羽毛球', icon: '🏸', keyword: '羽毛球场' },
  { id: 'tennis', name: '网球', icon: '🎾', keyword: '网球场' },
];

function SportTypeSelector({ currentType, onTypeChange }) {
  return (
    <div className="sport-selector">
      {sportTypes.map((sport) => (
        <button
          key={sport.id}
          className={`sport-btn ${currentType === sport.id ? 'active' : ''}`}
          onClick={() => onTypeChange(sport.id)}
        >
          <span className="sport-icon">{sport.icon}</span>
          <span className="sport-name">{sport.name}</span>
        </button>
      ))}
    </div>
  );
}

export { sportTypes };
export default SportTypeSelector;
