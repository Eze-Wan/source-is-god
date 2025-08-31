import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface PlayIconProps {
  size?: number;
  color?: string;
  isPlaying?: boolean;
}

export const PlayIcon: React.FC<PlayIconProps> = ({ 
  size = 24, 
  color = '#fff',
  isPlaying = false
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {isPlaying ? (
        // Pause icon - two bars
        <>
          <Path
            d="M8 5V19"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <Path
            d="M16 5V19"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </>
      ) : (
        // Play icon - triangle
        <Path
          d="M8 5L19 12L8 19V5Z"
          fill={color}
          stroke="none"
        />
      )}
    </Svg>
  );
};