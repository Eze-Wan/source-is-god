import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, StyleSheet, KeyboardAvoidingView, Platform, Modal, Image, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '../components/Screen';
import { SegmentedControl } from '../components/SegmentedControl';
import { MinimizedPlayer } from '../components/MinimizedPlayer';
import { ExpandedPlayer } from '../components/ExpandedPlayer';

const quickTopics = [
  { 
    title: 'Health', 
    description: 'Prayer for good health and healing',
    gradient: ['#E8F5E8', '#D4F1D4'],
    gradientDirection: [0.2, 0.8],
    image: require('../assets/images/topics/health.png')
  },
  { 
    title: 'Morning', 
    description: 'Morning blessing and guidance',
    gradient: ['#FFF3CD', '#FFEBA1'],
    gradientDirection: [0.3, 0.9],
    image: require('../assets/images/topics/morning.png')
  },
  { 
    title: 'Success', 
    description: 'Prayer for success in endeavors',
    gradient: ['#E1F5FE', '#B3E5FC'],
    gradientDirection: [0.1, 0.7],
    image: require('../assets/images/topics/success.png')
  },
  { 
    title: 'Family', 
    description: 'Blessing and protection for family',
    gradient: ['#F8E6FF', '#E6D7FF'],
    gradientDirection: [0.4, 0.6],
    image: require('../assets/images/topics/family.png')
  },
  { 
    title: 'Work', 
    description: 'Wisdom and favor at workplace',
    gradient: ['#FFF0E6', '#FFE4CC'],
    gradientDirection: [0.2, 0.9],
    image: require('../assets/images/topics/work.png')
  },
  { 
    title: 'Peace', 
    description: 'Prayer for inner peace and calm',
    gradient: ['#E3F2FD', '#BBDEFB'],
    gradientDirection: [0.5, 0.8],
    image: require('../assets/images/topics/peace.png')
  },
];

export const PrayerScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [customInput, setCustomInput] = useState('');
  const [targetName, setTargetName] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);
  const customInputRef = useRef<View>(null);
  
  // Animation values for each topic
  const animationRefs = useRef<{ [key: string]: Animated.Value }>({});
  
  // Initialize animation values for each topic
  quickTopics.forEach(topic => {
    if (!animationRefs.current[topic.title]) {
      animationRefs.current[topic.title] = new Animated.Value(1);
    }
  });
  
  // Media player state
  const [isPlayerExpanded, setIsPlayerExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0.3);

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

  const scrollToCustomInput = () => {
    setTimeout(() => {
      // Scroll to a position that brings the custom input into view
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 200);
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleExpandPlayer = () => {
    setIsPlayerExpanded(true);
  };

  const handleCollapsePlayer = () => {
    setIsPlayerExpanded(false);
  };

  const handleSeek = (position: number) => {
    setPlaybackProgress(position);
    console.log(`Seeking to: ${Math.round(position * 100)}%`);
  };

  return (
    <View style={styles.screenContainer}>
      <LinearGradient
        colors={['#FFB366', '#FF8C42', '#E67E22', '#D35400', '#C0392B', '#85C1E9']}
        locations={[0, 0.2, 0.4, 0.6, 0.85, 1]}
        start={{ x: 0.1, y: 0.2 }}
        end={{ x: 0.9, y: 0.8 }}
        style={styles.headerGradient}
      >
        <Text style={styles.title}>Prayer</Text>
        <SegmentedControl
          tabs={tabs}
          selectedIndex={selectedTab}
          onChange={setSelectedTab}
        />
      </LinearGradient>
      <View style={styles.contentWrapper}>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.keyboardAvoid}
      >
        <ScrollView 
          ref={scrollViewRef}
          style={[styles.content, { overflow: 'visible' }]} 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
        {/* Quick Topics - First Section */}
        <View style={styles.quickTopicsContainer}>
          <Text style={styles.label}>Quick Topics</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.topicsScroll}
            style={styles.topicsScrollView}
          >
            <View style={styles.topicsRow}>
              {quickTopics.map((topic) => (
                <TouchableOpacity
                  key={topic.title}
                  style={[
                    styles.topicCard,
                    selectedTopic === topic.title && styles.selectedTopicCard,
                  ]}
                  onPress={() => {
                    const animValue = animationRefs.current[topic.title];
                    
                    if (selectedTopic === topic.title) {
                      setSelectedTopic(null);
                      setCustomInput('');
                      // Animate back to normal size
                      Animated.timing(animValue, {
                        toValue: 1,
                        duration: 200,
                        useNativeDriver: true,
                      }).start();
                    } else {
                      // Reset previous selection animation
                      if (selectedTopic && animationRefs.current[selectedTopic]) {
                        Animated.timing(animationRefs.current[selectedTopic], {
                          toValue: 1,
                          duration: 200,
                          useNativeDriver: true,
                        }).start();
                      }
                      
                      setSelectedTopic(topic.title);
                      setCustomInput(topic.description);
                      // Animate to zoom size
                      Animated.timing(animValue, {
                        toValue: 1.1,
                        duration: 200,
                        useNativeDriver: true,
                      }).start();
                    }
                  }}
                >
                  <View style={styles.imageContainer}>
                    {topic.image && (
                      <Animated.Image
                        source={topic.image}
                        style={[
                          styles.topicImage,
                          {
                            transform: [{ scale: animationRefs.current[topic.title] }]
                          }
                        ]}
                        resizeMode="cover"
                      />
                    )}
                  </View>
                  <LinearGradient
                    colors={selectedTopic === topic.title ? ['#FFB366', '#FFB366'] : ['#FFF2E6', '#FFF2E6']}
                    start={{ x: topic.gradientDirection[0], y: 0 }}
                    end={{ x: topic.gradientDirection[1], y: 1 }}
                    style={styles.gradientCard}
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
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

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

        <View style={styles.section} ref={customInputRef}>
          <Text style={styles.label}>Custom Request</Text>
          <TextInput
            style={[styles.textInput, styles.multilineInput]}
            placeholder="Tell us what you'd like to pray about..."
            value={customInput}
            onChangeText={setCustomInput}
            onFocus={scrollToCustomInput}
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
      </KeyboardAvoidingView>
      </View>

      {/* Minimized Player */}
      <MinimizedPlayer
        mode="prayer"
        isPlaying={isPlaying}
        progress={playbackProgress}
        onTogglePlay={handleTogglePlay}
        onExpand={handleExpandPlayer}
        onSeek={handleSeek}
        lastPrayerTitle="Prayer for Good Health and Healing"
      />

      {/* Expanded Player Modal */}
      <Modal
        visible={isPlayerExpanded}
        animationType="slide"
        presentationStyle="overFullScreen"
        transparent={true}
      >
        <ExpandedPlayer
          mode="prayer"
          isPlaying={isPlaying}
          progress={playbackProgress}
          onTogglePlay={handleTogglePlay}
          onCollapse={handleCollapsePlayer}
          onSeek={handleSeek}
          prayerTitle="Prayer for Good Health and Healing"
          prayerContent="Heavenly Father, I come before You seeking Your healing touch upon my body, mind, and spirit. Grant me strength and restore my health according to Your perfect will. I trust in Your power to heal and Your love that sustains me through every challenge. By Your wounds we are healed, and I claim that promise today. Amen."
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
  headerGradient: {
    paddingTop: 60,
    paddingBottom: 10,
    paddingHorizontal: 20,
    zIndex: 10,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  contentWrapper: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    overflow: 'visible',
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter_600SemiBold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  keyboardAvoid: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    marginBottom: 28,
    paddingTop: 4,
    overflow: 'visible',
  },
  quickTopicsContainer: {
    marginTop: 12,
    marginBottom: 28,
    overflow: 'visible',
  },
  inputSection: {
    marginBottom: 28,
    paddingTop: 4,
  },
  label: {
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
    marginBottom: 16,
    fontWeight: '700',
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
  topicsScrollView: {
    marginLeft: -20,
    marginRight: -20,
    overflow: 'visible',
  },
  topicsScroll: {
    paddingLeft: 20,
    paddingRight: 20,
  },
  topicsContainer: {
    flexDirection: 'row',
  },
  topicsRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  topicCard: {
    width: 165,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    marginRight: 8,
    overflow: 'hidden',
    borderRadius: 12,
  },
  imageContainer: {
    height: 80,
    backgroundColor: '#f8f9fa',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    overflow: 'hidden',
  },
  topicImage: {
    width: '100%',
    height: '100%',
  },
  gradientCard: {
    padding: 14,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  selectedTopicCard: {
  },
  topicCardTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
    marginBottom: 4,
  },
  selectedTopicCardTitle: {
    color: '#2C1810',
    fontWeight: '700',
  },
  topicCardDescription: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    lineHeight: 16,
  },
  selectedTopicCardDescription: {
    color: '#2C1810',
    fontWeight: '500',
  },
  generateButton: {
    backgroundColor: '#DC2626',
    borderRadius: 50,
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