import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions, Share, PanResponder, Animated, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Slider from '@react-native-community/slider';
import { audioService, formatTime } from '../services/audioService';
import { PlayIcon, SkipIcon, Skip15Icon, ChevronDownIcon } from './icons';

interface ExpandedPlayerProps {
  mode: 'prayer' | 'music';
  isPlaying: boolean;
  progress: number;
  onTogglePlay: () => void;
  onCollapse: () => void;
  onSeek?: (position: number) => void;
  onSkipBack?: () => void;
  onSkipForward?: () => void;
  // Prayer mode props
  prayerContent?: string;
  prayerTitle?: string;
  // Music mode props
  songTitle?: string;
  artistName?: string;
  albumCover?: string;
  // Audio timing
  currentTime?: number;
  duration?: number;
}

export const ExpandedPlayer: React.FC<ExpandedPlayerProps> = ({
  mode,
  isPlaying,
  progress,
  onTogglePlay,
  onCollapse,
  onSeek,
  onSkipBack,
  onSkipForward,
  prayerContent = "Heavenly Father, I come before You seeking Your healing touch upon my body, mind, and spirit. Grant me strength and restore my health according to Your perfect will.",
  prayerTitle = "Prayer for Health",
  songTitle = "Amazing Grace",
  artistName = "Hillsong",
  albumCover,
  currentTime = 0,
  duration = 0,
}) => {
  const screenHeight = Dimensions.get('window').height;
  const screenWidth = Dimensions.get('window').width;
  const translateY = useRef(new Animated.Value(0)).current;
  
  // Sample prayer cards data - will be dynamic later
  const prayerCards = [
    {
      id: '1',
      title: 'Prayer for Health',
      content: 'Heavenly Father, I come before You seeking Your healing touch upon my body, mind, and spirit. Grant me strength and restore my health according to Your perfect will.',
      color: '#E8F5E8', // Light green
      type: 'personal'
    },
    {
      id: '2', 
      title: 'Prayer for Peace',
      content: 'Lord, in this time of uncertainty and chaos, I seek Your peace that surpasses all understanding. Calm my anxious heart and guide my thoughts toward Your truth.',
      color: '#E8F0FF', // Light blue
      type: 'personal'
    },
    {
      id: '3',
      title: 'Prayer for Others',
      content: 'God, I lift up those who are struggling today. Provide comfort to those who mourn, healing to those who are sick, and hope to those who feel lost.',
      color: '#FFF0E8', // Light orange
      type: 'others'
    }
  ];
  
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  
  // Skip 15 seconds functionality
  const handleSkip15Back = async () => {
    if (mode === 'music') {
      await audioService.skipBackward(15);
    } else if (onSeek) {
      const newProgress = Math.max(0, progress - (15 / 300)); // Assuming 5 min track
      onSeek(newProgress);
    }
  };
  
  const handleSkip15Forward = async () => {
    if (mode === 'music') {
      await audioService.skipForward(15);
    } else if (onSeek) {
      const newProgress = Math.min(1, progress + (15 / 300)); // Assuming 5 min track
      onSeek(newProgress);
    }
  };

  const handleSkipToBeginning = async () => {
    if (mode === 'music') {
      await audioService.seekToBeginning();
    } else if (onSeek) {
      onSeek(0);
    }
  };

  const handleSkipToEnd = async () => {
    if (mode === 'music') {
      await audioService.seekToEnd();
    } else if (onSeek) {
      onSeek(1);
    }
  };
  
  // Smooth drag to collapse functionality
  const headerPanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    
    onPanResponderGrant: () => {
      translateY.setOffset(translateY._value);
      translateY.setValue(0);
    },
    
    onPanResponderMove: (event, gestureState) => {
      // Only respond to downward drags
      if (gestureState.dy > 0) {
        translateY.setValue(gestureState.dy);
      }
    },
    
    onPanResponderRelease: (event, gestureState) => {
      translateY.flattenOffset();
      
      // If dragged more than 30% of screen height, collapse
      if (gestureState.dy > screenHeight * 0.3) {
        // Animate to collapse
        Animated.timing(translateY, {
          toValue: screenHeight,
          duration: 200,
          useNativeDriver: true,
        }).start(() => {
          onCollapse();
        });
      } else {
        // Snap back to original position
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      }
    },
  });

  const handleShare = async () => {
    if (mode === 'prayer') {
      try {
        await Share.share({
          message: `${prayerTitle}\n\n${prayerContent}`,
          title: 'Prayer from Source Is God',
        });
      } catch (error) {
        console.error('Error sharing prayer:', error);
      }
    }
  };

  return (
    <SafeAreaView style={styles.safeAreaContainer} edges={['top']}>
      <Animated.View style={[styles.container, { 
        transform: [{ translateY }]
      }]}>
        {/* Drag Indicator */}
        <View style={styles.dragIndicator} {...headerPanResponder.panHandlers}>
          <View style={styles.dragHandle} />
        </View>
        
        {/* Draggable Header */}
        <View style={styles.header} {...headerPanResponder.panHandlers}>
        <TouchableOpacity style={styles.collapseButton} onPress={onCollapse}>
          <ChevronDownIcon size={20} color="#666" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {mode === 'prayer' ? 'Prayer' : 'Now Playing'}
        </Text>
        <View style={styles.headerRight} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        {mode === 'prayer' ? (
          // Prayer Mode Content - Horizontal Cards
          <View style={styles.prayerContent}>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              pagingEnabled
              decelerationRate="fast"
              style={styles.cardScrollView}
              contentContainerStyle={styles.cardsContainer}
              snapToInterval={Dimensions.get('window').width - 60}
              snapToAlignment="center"
            >
              {prayerCards.map((card, index) => (
                <View key={card.id} style={[styles.prayerCard, { backgroundColor: card.color }]}>
                  <View style={styles.cardContent}>
                    <Text style={styles.cardTitle}>{card.title}</Text>
                    <Text style={styles.cardText}>{card.content}</Text>
                    
                    {/* Source Is God Logo */}
                    <View style={styles.logoContainer}>
                      <Text style={styles.logoText}>Source Is God</Text>
                    </View>
                  </View>
                </View>
              ))}
            </ScrollView>
            
            {/* Share Button */}
            <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
              <Text style={styles.shareButtonText}>Share Prayer 📤</Text>
            </TouchableOpacity>
          </View>
        ) : (
          // Music Mode Content
          <View style={styles.musicContent}>
            <View style={styles.albumCoverLarge}>
              {albumCover ? (
                <Image source={{ uri: albumCover }} style={styles.albumImage} />
              ) : (
                <View style={styles.albumPlaceholderContainer}>
                  <Text style={styles.albumPlaceholderLarge}>🎵</Text>
                  <Text style={styles.noAlbumText}>No Album Art</Text>
                </View>
              )}
            </View>
            <Text style={styles.musicTitle}>{songTitle}</Text>
            <Text style={styles.musicArtist}>{artistName}</Text>
          </View>
        )}
      </View>

      {/* Media Controls */}
      <View style={styles.mediaControls}>
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <Slider
            style={styles.slider}
            value={progress}
            onValueChange={async (value) => {
              if (mode === 'music') {
                await audioService.seekTo(value);
              } else if (onSeek) {
                onSeek(value);
              }
            }}
            minimumValue={0}
            maximumValue={1}
            minimumTrackTintColor="#DC2626"
            maximumTrackTintColor="#E5E5E5"
            thumbStyle={styles.sliderThumb}
            trackStyle={styles.sliderTrack}
          />
          
          {/* Time Display */}
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>
              {formatTime(currentTime)}
            </Text>
            <Text style={styles.timeText}>
              {duration > 0 ? `-${formatTime(duration - currentTime)}` : '0:00'}
            </Text>
          </View>
        </View>

        {/* Control Buttons */}
        <View style={styles.controlButtons}>
          {/* Skip to Beginning */}
          <TouchableOpacity 
            style={styles.controlButton}
            onPress={handleSkipToBeginning}
          >
            <SkipIcon size={20} color="#666" direction="backward" />
          </TouchableOpacity>
          
          {/* 15 Second Back */}
          <TouchableOpacity 
            style={styles.skipButton}
            onPress={handleSkip15Back}
          >
            <Skip15Icon size={28} color="#666" direction="backward" />
          </TouchableOpacity>
          
          {/* Play/Pause */}
          <TouchableOpacity style={styles.playButtonLarge} onPress={onTogglePlay}>
            <PlayIcon size={28} color="#fff" isPlaying={isPlaying} />
          </TouchableOpacity>
          
          {/* 15 Second Forward */}
          <TouchableOpacity 
            style={styles.skipButton}
            onPress={handleSkip15Forward}
          >
            <Skip15Icon size={28} color="#666" direction="forward" />
          </TouchableOpacity>
          
          {/* Skip to End/Next */}
          <TouchableOpacity 
            style={styles.controlButton}
            onPress={handleSkipToEnd}
          >
            <SkipIcon size={20} color="#666" direction="forward" />
          </TouchableOpacity>
        </View>
      </View>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: 'hidden',
  },
  dragIndicator: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingTop: 8,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#D1D5DB',
    borderRadius: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    minHeight: 56,
  },
  collapseButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  collapseIcon: {
    fontSize: 20,
    color: '#666',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
  },
  headerRight: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  prayerContent: {
    flex: 1,
    paddingVertical: 20,
  },
  cardScrollView: {
    marginHorizontal: -20, // Break out of content padding to reach screen edges
  },
  cardsContainer: {
    paddingHorizontal: 20, // Restore some padding for first/last cards
  },
  prayerCard: {
    width: Dimensions.get('window').width - 80,
    marginHorizontal: 10,
    borderRadius: 16,
    padding: 20,
    justifyContent: 'space-between',
    minHeight: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 24,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
    marginBottom: 20,
    textAlign: 'left',
  },
  cardText: {
    fontSize: 18,
    fontFamily: 'Inter_400Regular',
    color: '#333',
    lineHeight: 28,
    textAlign: 'left',
    flex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  logoText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#666',
    textAlign: 'center',
  },
  shareButton: {
    backgroundColor: '#DC2626',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  shareButtonText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#fff',
  },
  musicContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  albumCoverLarge: {
    width: 280,
    height: 280,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  albumImage: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  albumPlaceholderContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  albumPlaceholderLarge: {
    fontSize: 60,
    marginBottom: 8,
  },
  noAlbumText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#999',
    textAlign: 'center',
  },
  musicTitle: {
    fontSize: 24,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 8,
  },
  musicArtist: {
    fontSize: 18,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    textAlign: 'center',
  },
  mediaControls: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  progressContainer: {
    marginBottom: 30,
    paddingHorizontal: 0,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: 4,
  },
  timeText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#666',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderTrack: {
    height: 6,
    borderRadius: 3,
  },
  sliderThumb: {
    width: 24,
    height: 24,
    backgroundColor: '#DC2626',
  },
  controlButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
  },
  skipButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
  },
  playButtonLarge: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButtonTextLarge: {
    fontSize: 28,
    color: '#fff',
  },
});