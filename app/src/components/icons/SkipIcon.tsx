import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface SkipIconProps {
  size?: number;
  color?: string;
  direction: 'backward' | 'forward';
}

export const SkipIcon: React.FC<SkipIconProps> = ({ 
  size = 24, 
  color = '#666',
  direction
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {direction === 'backward' ? (
        // Skip to beginning: bar + arrow pointing left
        <>
          <Path
            d="M6 5V19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <Path
            d="M18 5L9 12L18 19V5Z"
            fill={color}
            stroke="none"
          />
        </>
      ) : (
        // Skip to end: arrow pointing right + bar
        <>
          <Path
            d="M6 5L15 12L6 19V5Z"
            fill={color}
            stroke="none"
          />
          <Path
            d="M18 5V19"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}
    </Svg>
  );
};