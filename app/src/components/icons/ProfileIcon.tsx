import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

interface ProfileIconProps {
  size?: number;
  color?: string;
  filled?: boolean;
}

export const ProfileIcon: React.FC<ProfileIconProps> = ({ 
  size = 24, 
  color = '#666', 
  filled = false 
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Head */}
      <Circle
        cx="12"
        cy="8"
        r="4"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth="1.5"
      />
      {/* Body/Shoulders - flat bottom */}
      <Path
        d="M6 21V19C6 16.5 8.5 14 12 14S18 16.5 18 19V21H6Z"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};