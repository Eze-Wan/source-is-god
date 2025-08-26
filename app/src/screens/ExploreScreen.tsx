import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Screen } from '../components/Screen';
import { SegmentedControl } from '../components/SegmentedControl';

export const ExploreScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  const tabs = ['Shop', 'Music'];

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
        <SegmentedControl
          tabs={tabs}
          selectedIndex={selectedTab}
          onChange={setSelectedTab}
        />
      </View>

      <View style={styles.content}>
        {selectedTab === 0 ? (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Shop</Text>
            <Text style={styles.placeholderSubtext}>Merchandise coming soon...</Text>
          </View>
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Music</Text>
            <Text style={styles.placeholderSubtext}>Streaming coming soon...</Text>
          </View>
        )}
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
    marginBottom: 20,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 24,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
    marginBottom: 10,
  },
  placeholderSubtext: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#666',
  },
});