import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

interface DevotionIconProps {
  size?: number;
  color?: string;
  filled?: boolean;
}

export const DevotionIcon: React.FC<DevotionIconProps> = ({ 
  size = 24, 
  color = '#666', 
  filled = false 
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Bible book */}
      <Rect
        x="4"
        y="3"
        width="16"
        height="18"
        rx="2"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth="1.5"
      />
      {/* Bible pages */}
      <Path
        d="M6 3V21"
        stroke={filled ? 'white' : color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Cross on cover */}
      <Path
        d="M12 7V13M9 10H15"
        stroke={filled ? 'white' : color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Page lines */}
      <Path
        d="M8 16H16M8 18H14"
        stroke={filled ? 'white' : color}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </Svg>
  );
};