import React from 'react';
import './led-strip.css';

const LedStrip: React.FC = () => {
    const ledCount = 1;
    return (
        <div className="led-strip">
            {Array.from({ length: ledCount }).map((_, index) => (
                <div key={index} />
            ))}
            <div className="led-shine" />
        </div>
    );
};

export default LedStrip; 