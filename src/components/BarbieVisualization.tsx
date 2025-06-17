
import React from 'react';

interface BarbieVisualizationProps {
  scrollProgress: number;
}

export const BarbieVisualization: React.FC<BarbieVisualizationProps> = ({ scrollProgress }) => {
  const sparkleCount = 25;
  const heartCount = 15;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating sparkles */}
      <div className="absolute inset-0">
        {Array.from({ length: sparkleCount }).map((_, i) => (
          <div
            key={`sparkle-${i}`}
            className="absolute animate-pulse"
            style={{
              left: `${(i * 4.2) % 100}%`,
              top: `${(i * 3.7 + scrollProgress * 30) % 100}%`,
              transform: `scale(${0.3 + Math.sin(scrollProgress * 3 + i) * 0.4}) rotate(${scrollProgress * 180 + i * 15}deg)`,
              animationDelay: `${i * 0.15}s`,
              animationDuration: `${1.5 + (i % 3)}s`
            }}
          >
            <div className="text-xl">✨</div>
          </div>
        ))}
      </div>

      {/* Floating hearts */}
      <div className="absolute inset-0">
        {Array.from({ length: heartCount }).map((_, i) => (
          <div
            key={`heart-${i}`}
            className="absolute animate-bounce"
            style={{
              left: `${(i * 6.8) % 100}%`,
              top: `${(i * 5.2 + scrollProgress * 40) % 100}%`,
              transform: `scale(${0.4 + Math.cos(scrollProgress * 2 + i) * 0.3})`,
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${2 + (i % 2)}s`,
              color: `hsl(${300 + (i * 10)}, 80%, 70%)`
            }}
          >
            <div className="text-2xl">💖</div>
          </div>
        ))}
      </div>

      {/* Barbie silhouette */}
      <div 
        className="absolute right-10 top-1/2 transform -translate-y-1/2 opacity-20"
        style={{ 
          transform: `translateY(${-50 + scrollProgress * 20}%) scale(${0.8 + scrollProgress * 0.2})`,
          filter: 'drop-shadow(0 0 20px rgba(236, 72, 153, 0.3))'
        }}
      >
        <div className="text-9xl">👱‍♀️</div>
      </div>

      {/* Geometric shapes in Barbie colors */}
      <div className="absolute top-1/4 left-1/4 opacity-30">
        <div 
          className="w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full animate-pulse"
          style={{ 
            animationDuration: '3s',
            transform: `rotate(${scrollProgress * 360}deg)`
          }}
        ></div>
      </div>

      <div className="absolute bottom-1/3 right-1/3 opacity-25">
        <div 
          className="w-16 h-16 bg-gradient-to-tr from-cyan-400 to-pink-400 transform rotate-45 animate-spin"
          style={{ 
            animationDuration: '8s',
            borderRadius: '20%'
          }}
        ></div>
      </div>

      {/* Star bursts */}
      <div className="absolute top-1/6 right-1/5 opacity-40">
        <div 
          className="text-6xl animate-pulse"
          style={{ 
            color: '#FFD700',
            filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.5))',
            transform: `rotate(${scrollProgress * 180}deg)`
          }}
        >
          ⭐
        </div>
      </div>
    </div>
  );
};
