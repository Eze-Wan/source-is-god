import React from 'react';
import Svg, { Path, Text as SvgText } from 'react-native-svg';

interface Skip15IconProps {
  size?: number;
  color?: string;
  direction: 'backward' | 'forward';
}

export const Skip15Icon: React.FC<Skip15IconProps> = ({ 
  size = 24, 
  color = '#666',
  direction
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      {direction === 'backward' ? (
        // 15 second rewind - 280° arc
        <>
          {/* Large circular arc - counter-clockwise */}
          <Path
            d="M14 2.5C19.8 2.5 24.5 7.2 24.5 13C24.5 18.8 19.8 23.5 14 23.5C8.2 23.5 3.5 18.8 3.5 13C3.5 10.2 4.5 7.7 6.2 5.8"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Clear arrow pointing counter-clockwise */}
          <Path
            d="M6.2 5.8L3.5 7.5L5.2 10.2L6.2 5.8Z"
            fill={color}
            stroke="none"
          />
          {/* Number 15 in center */}
          <SvgText
            x="14"
            y="16"
            fontSize="9"
            fill={color}
            textAnchor="middle"
            fontWeight="700"
          >
            15
          </SvgText>
        </>
      ) : (
        // 15 second fast forward - 280° arc
        <>
          {/* Large circular arc - clockwise */}
          <Path
            d="M14 25.5C8.2 25.5 3.5 20.8 3.5 15C3.5 9.2 8.2 4.5 14 4.5C19.8 4.5 24.5 9.2 24.5 15C24.5 17.8 23.5 20.3 21.8 22.2"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Clear arrow pointing clockwise */}
          <Path
            d="M21.8 22.2L24.5 20.5L22.8 17.8L21.8 22.2Z"
            fill={color}
            stroke="none"
          />
          {/* Number 15 in center */}
          <SvgText
            x="14"
            y="17"
            fontSize="9"
            fill={color}
            textAnchor="middle"
            fontWeight="700"
          >
            15
          </SvgText>
        </>
      )}
    </Svg>
  );
};