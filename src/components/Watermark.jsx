import React from 'react';
import coupleHugging from '../assets/couple_hugging.png';

export default function Watermark() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden flex items-center justify-center opacity-[0.08] select-none">
      <img
        src={coupleHugging}
        alt="Romantic Couple Watermark"
        className="w-[85%] max-w-[600px] md:max-w-[700px] object-contain select-none pointer-events-none filter brightness-110 saturate-75"
      />
    </div>
  );
}
