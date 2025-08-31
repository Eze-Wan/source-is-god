import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { PlayIcon } from './icons';

interface MinimizedPlayerProps {
  mode: 'prayer' | 'music';
  isPlaying: boolean;
  progress: number; // 0-1 for progress bar
  onTogglePlay: () => void;
  onExpand: () => void;
  onSeek?: (position: number) => void; // New callback for seeking
  // Prayer mode props
  lastPrayerTitle?: string;
  // Music mode props
  songTitle?: string;
  artistName?: string;
  albumCover?: string;
}

export const MinimizedPlayer: React.FC<MinimizedPlayerProps> = ({
  mode,
  isPlaying,
  progress,
  onTogglePlay,
  onExpand,
  onSeek,
  lastPrayerTitle = "Prayer for Health",
  songTitle = "Amazing Grace",
  artistName = "Hillsong",
  albumCover,
}) => {

  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <Slider
          style={styles.slider}
          value={progress}
          onValueChange={(value) => {
            if (onSeek) {
              onSeek(value);
            }
          }}
          minimumValue={0}
          maximumValue={1}
          minimumTrackTintColor="#DC2626"
          maximumTrackTintColor="#E5E5E5"
          thumbStyle={styles.sliderThumb}
          trackStyle={styles.sliderTrack}
          thumbTouchSize={{ width: 44, height: 44 }}
        />
      </View>

      {/* Main Player Content */}
      <TouchableOpacity style={styles.playerContent} onPress={onExpand} activeOpacity={0.8}>
        <View style={styles.contentRow}>
          {/* Album Cover (only for music) */}
          {mode === 'music' && (
            <View style={styles.albumCover}>
              <Text style={styles.albumPlaceholder}>🎵</Text>
            </View>
          )}

          {/* Text Stack */}
          <View style={styles.textStack}>
            <Text style={styles.topText}>
              {mode === 'prayer' ? 'Last Prayer' : artistName}
            </Text>
            <Text style={styles.bottomText} numberOfLines={1}>
              {mode === 'prayer' ? lastPrayerTitle : songTitle}
            </Text>
          </View>

          {/* Play/Stop Button */}
          <TouchableOpacity style={styles.playButton} onPress={onTogglePlay}>
            <PlayIcon size={16} color="#fff" isPlaying={isPlaying} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20, // Positioned above bottom navigation
    left: 12,
    right: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 12,
    borderRadius: 16,
  },
  progressBarContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 16,
    justifyContent: 'center',
  },
  slider: {
    width: '100%',
    height: 16,
  },
  sliderTrack: {
    height: 3,
    borderRadius: 2,
  },
  sliderThumb: {
    width: 16,
    height: 16,
    backgroundColor: '#DC2626',
    borderRadius: 8,
  },
  playerContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  albumCover: {
    width: 40,
    height: 40,
    borderRadius: 6,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  albumPlaceholder: {
    fontSize: 18,
  },
  textStack: {
    flex: 1,
    marginRight: 12,
  },
  topText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    marginBottom: 2,
  },
  bottomText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButtonText: {
    fontSize: 16,
    color: '#fff',
  },
});