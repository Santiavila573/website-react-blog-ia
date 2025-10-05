
import React from 'react';

interface ScrollProgressProps {
  progress: number;
}

const ScrollProgress: React.FC<ScrollProgressProps> = ({ progress }) => {
  return (
    <div className="fixed top-0 left-0 w-full h-1 z-[60] pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-cyan-400 to-purple-500"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  );
};

export default ScrollProgress;