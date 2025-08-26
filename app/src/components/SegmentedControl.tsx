import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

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
  return (
    <View style={styles.container}>
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.tab,
            index === selectedIndex && styles.selectedTab,
            index === 0 && styles.firstTab,
            index === tabs.length - 1 && styles.lastTab,
          ]}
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
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 2,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedTab: {
    backgroundColor: '#fff',
    borderRadius: 6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  firstTab: {
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
  },
  lastTab: {
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },
  tabText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    fontWeight: '500',
  },
  selectedTabText: {
    color: '#000',
    fontWeight: '600',
  },
});