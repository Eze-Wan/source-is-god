import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, StyleSheet } from 'react-native';
import { Screen } from '../components/Screen';
import { SegmentedControl } from '../components/SegmentedControl';

const quickTopics = [
  { title: 'Health', description: 'Prayer for good health and healing' },
  { title: 'Morning', description: 'Morning blessing and guidance' },
  { title: 'Success', description: 'Prayer for success in endeavors' },
  { title: 'Family', description: 'Blessing and protection for family' },
  { title: 'Work', description: 'Wisdom and favor at workplace' },
  { title: 'Peace', description: 'Prayer for inner peace and calm' },
];

export const PrayerScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [customInput, setCustomInput] = useState('');
  const [targetName, setTargetName] = useState('');

  const tabs = ['Pray for Me', 'Pray for Others'];

  const handleGeneratePrayer = () => {
    // TODO: Implement prayer generation
    console.log('Generate Prayer clicked', {
      mode: selectedTab === 0 ? 'self' : 'others',
      topic: selectedTopic,
      userInput: customInput,
      targetName: selectedTab === 1 ? targetName : undefined,
    });
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Prayer</Text>
        <SegmentedControl
          tabs={tabs}
          selectedIndex={selectedTab}
          onChange={setSelectedTab}
        />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {selectedTab === 1 && (
          <View style={styles.inputSection}>
            <Text style={styles.label}>Who are you praying for?</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Enter their name..."
              value={targetName}
              onChangeText={setTargetName}
            />
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.label}>Quick Topics</Text>
          <View style={styles.topicsGrid}>
            {quickTopics.map((topic) => (
              <TouchableOpacity
                key={topic.title}
                style={[
                  styles.topicCard,
                  selectedTopic === topic.title && styles.selectedTopicCard,
                ]}
                onPress={() => {
                  if (selectedTopic === topic.title) {
                    setSelectedTopic(null);
                    setCustomInput('');
                  } else {
                    setSelectedTopic(topic.title);
                    setCustomInput(topic.description);
                  }
                }}
              >
                <Text
                  style={[
                    styles.topicCardTitle,
                    selectedTopic === topic.title && styles.selectedTopicCardTitle,
                  ]}
                >
                  {topic.title}
                </Text>
                <Text
                  style={[
                    styles.topicCardDescription,
                    selectedTopic === topic.title && styles.selectedTopicCardDescription,
                  ]}
                >
                  {topic.description}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Custom Request</Text>
          <TextInput
            style={[styles.textInput, styles.multilineInput]}
            placeholder="Tell us what you'd like to pray about..."
            value={customInput}
            onChangeText={setCustomInput}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={styles.generateButton}
          onPress={handleGeneratePrayer}
        >
          <Text style={styles.generateButtonText}>Pray Now ✨</Text>
        </TouchableOpacity>
      </ScrollView>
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
  section: {
    marginBottom: 24,
  },
  inputSection: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    color: '#333',
    marginBottom: 12,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    backgroundColor: '#fff',
  },
  multilineInput: {
    minHeight: 100,
  },
  topicsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  topicCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  selectedTopicCard: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  topicCardTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
    marginBottom: 4,
  },
  selectedTopicCardTitle: {
    color: '#fff',
  },
  topicCardDescription: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    lineHeight: 16,
  },
  selectedTopicCardDescription: {
    color: '#fff',
    opacity: 0.9,
  },
  generateButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 16,
    marginTop: 20,
    marginBottom: 40,
  },
  generateButtonText: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#fff',
    textAlign: 'center',
  },
});