import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

interface PrayerIconProps {
  size?: number;
  color?: string;
  filled?: boolean;
}

export const PrayerIcon: React.FC<PrayerIconProps> = ({ 
  size = 24, 
  color = '#666', 
  filled = false 
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Simple Cross Design */}
      {/* Vertical line */}
      <Path
        d="M12 4V20"
        stroke={color}
        strokeWidth={filled ? "3" : "2"}
        strokeLinecap="round"
      />
      {/* Horizontal line */}
      <Path
        d="M8 10H16"
        stroke={color}
        strokeWidth={filled ? "3" : "2"}
        strokeLinecap="round"
      />
      {/* Filled background circle for active state */}
      {filled && (
        <>
          <Path
            d="M12 2C17 2 20 5 20 10C20 15 17 18 12 18C7 18 4 15 4 10C4 5 7 2 12 2Z"
            fill={color}
            opacity="0.2"
          />
        </>
      )}
    </Svg>
  );
};