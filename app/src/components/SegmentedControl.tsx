import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';

interface SegmentedControlProps {
  tabs: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({
  tabs,
  selectedIndex,
  onChange,
}) => {
  const slideAnimation = useRef(new Animated.Value(0)).current;
  const containerRef = useRef<View>(null);
  const [containerWidth, setContainerWidth] = React.useState(0);

  useEffect(() => {
    if (containerWidth > 0) {
      const tabWidth = (containerWidth - 6) / tabs.length; // subtract padding
      const targetPosition = selectedIndex * tabWidth;
      
      Animated.timing(slideAnimation, {
        toValue: targetPosition,
        duration: 250,
        useNativeDriver: false,
      }).start();
    }
  }, [selectedIndex, containerWidth]);

  const handleLayout = (event: any) => {
    const { width } = event.nativeEvent.layout;
    setContainerWidth(width);
  };

  const tabWidth = containerWidth > 0 ? (containerWidth - 6) / tabs.length : 0;

  return (
    <View 
      ref={containerRef}
      style={styles.container}
      onLayout={handleLayout}
    >
      {containerWidth > 0 && (
        <Animated.View
          style={[
            styles.slider,
            {
              width: tabWidth - 4,
              height: 36,
              transform: [{ translateX: slideAnimation }],
            },
          ]}
        />
      )}
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={index}
          style={styles.tab}
          onPress={() => onChange(index)}
        >
          <Text
            style={[
              styles.tabText,
              index === selectedIndex && styles.selectedTabText,
            ]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    flexDirection: 'row',
    backgroundColor: '#FFF8F0',
    borderRadius: 50,
    padding: 3,
    marginBottom: 20,
  },
  slider: {
    position: 'absolute',
    top: 5,
    left: 5,
    backgroundColor: '#FFD4A3',
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    zIndex: 1,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  tabText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    fontWeight: '500',
  },
  selectedTabText: {
    color: '#2C1810',
    fontWeight: '900',
  },
});