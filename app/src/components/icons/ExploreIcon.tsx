import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

interface ExploreIconProps {
  size?: number;
  color?: string;
  filled?: boolean;
}

export const ExploreIcon: React.FC<ExploreIconProps> = ({ 
  size = 24, 
  color = '#666', 
  filled = false 
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Globe outline */}
      <Circle
        cx="12"
        cy="12"
        r="9"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth="1.5"
      />
      {/* Latitude lines */}
      <Path
        d="M3 12H21M5.6 7H18.4M5.6 17H18.4"
        stroke={filled ? 'white' : color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Longitude lines */}
      <Path
        d="M12 3C14.5 6 14.5 18 12 21M12 3C9.5 6 9.5 18 12 21"
        stroke={filled ? 'white' : color}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
};