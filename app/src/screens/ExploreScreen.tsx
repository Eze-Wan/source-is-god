import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, TouchableOpacity, Alert, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '../components/Screen';
import { SegmentedControl } from '../components/SegmentedControl';
import { MinimizedPlayer } from '../components/MinimizedPlayer';
import { ExpandedPlayer } from '../components/ExpandedPlayer';
import { getAllMusic, Song } from '../services/musicService';
import { audioService } from '../services/audioService';
import { PlayIcon } from '../components/icons';

export const ExploreScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  
  // Music library state
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  
  // Media player state
  const [isPlayerExpanded, setIsPlayerExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const tabs = ['Shop', 'Music'];

  // Load music from Firebase when Music tab is selected
  useEffect(() => {
    if (selectedTab === 1) {
      loadMusic();
    }
  }, [selectedTab]);

  // Set up audio service callbacks
  useEffect(() => {
    audioService.onPlaybackStatusUpdate = (status) => {
      setIsPlaying(status.isPlaying);
      setPlaybackProgress(status.progress);
      setCurrentTime(status.position);
      setDuration(status.duration);
    };

    return () => {
      audioService.cleanup();
    };
  }, []);

  const loadMusic = async () => {
    setLoading(true);
    try {
      const musicFiles = await getAllMusic();
      setSongs(musicFiles);
      if (musicFiles.length > 0 && !currentSong) {
        setCurrentSong(musicFiles[0]); // Set first song as current
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load music from Firebase');
      console.error('Error loading music:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaySong = async (song: Song) => {
    try {
      setCurrentSong(song);
      setPlaybackProgress(0);
      
      // Load and play the song
      await audioService.loadSong(song);
      await audioService.play();
      
      console.log('Playing song:', song.title);
    } catch (error) {
      Alert.alert('Playback Error', 'Failed to play the selected song');
      console.error('Error playing song:', error);
    }
  };

  const handleTogglePlay = async () => {
    try {
      if (isPlaying) {
        await audioService.pause();
      } else {
        if (currentSong && audioService.getCurrentSong()?.id !== currentSong.id) {
          // Load current song if it's different
          await audioService.loadSong(currentSong);
        }
        await audioService.play();
      }
    } catch (error) {
      Alert.alert('Playback Error', 'Failed to toggle playback');
      console.error('Error toggling playback:', error);
    }
  };

  const handleExpandPlayer = () => {
    setIsPlayerExpanded(true);
  };

  const handleCollapsePlayer = () => {
    setIsPlayerExpanded(false);
  };

  const handleSeek = async (position: number) => {
    try {
      await audioService.seekTo(position);
      console.log(`Seeking to: ${Math.round(position * 100)}%`);
    } catch (error) {
      console.error('Error seeking:', error);
    }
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
        <Text style={styles.title}>Explore</Text>
        <SegmentedControl
          tabs={tabs}
          selectedIndex={selectedTab}
          onChange={setSelectedTab}
        />
      </LinearGradient>
      <View style={styles.contentWrapper}>
        {selectedTab === 0 ? (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Shop</Text>
            <Text style={styles.placeholderSubtext}>Merchandise coming soon...</Text>
          </View>
        ) : (
          <View style={styles.musicContent}>
            {loading ? (
              <View style={styles.placeholder}>
                <Text style={styles.placeholderText}>Loading Music...</Text>
                <Text style={styles.placeholderSubtext}>Fetching songs from Firebase</Text>
              </View>
            ) : songs.length === 0 ? (
              <View style={styles.placeholder}>
                <Text style={styles.placeholderText}>No Music Found</Text>
                <Text style={styles.placeholderSubtext}>Upload music files to Firebase Storage</Text>
              </View>
            ) : (
              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.sectionTitle}>Your Music Library</Text>
                {songs.map((song) => (
                  <TouchableOpacity 
                    key={song.id} 
                    style={[
                      styles.songItem,
                      currentSong?.id === song.id && styles.currentSongItem
                    ]}
                    onPress={() => handlePlaySong(song)}
                  >
                    {/* Album Cover */}
                    <View style={styles.albumCoverSmall}>
                      {song.albumCover ? (
                        <Image source={{ uri: song.albumCover }} style={styles.albumCoverImage} />
                      ) : (
                        <Text style={styles.albumPlaceholder}>🎵</Text>
                      )}
                    </View>
                    
                    <View style={styles.songInfo}>
                      <Text style={[
                        styles.songTitle,
                        currentSong?.id === song.id && styles.currentSongTitle
                      ]}>
                        {song.title}
                      </Text>
                      <Text style={[
                        styles.songArtist,
                        currentSong?.id === song.id && styles.currentSongArtist
                      ]}>
                        {song.artist}
                      </Text>
                    </View>
                    
                    <TouchableOpacity 
                      style={[
                        styles.playButton,
                        currentSong?.id === song.id && isPlaying && styles.playingButton
                      ]}
                      onPress={() => handlePlaySong(song)}
                    >
                      <PlayIcon 
                        size={16} 
                        color={currentSong?.id === song.id && isPlaying ? "#DC2626" : "#000"} 
                        isPlaying={currentSong?.id === song.id && isPlaying}
                      />
                    </TouchableOpacity>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </View>
        )}
      </View>

      {/* Show MinimizedPlayer only when on Music tab and song is selected */}
      {selectedTab === 1 && currentSong && (
        <MinimizedPlayer
          mode="music"
          isPlaying={isPlaying}
          progress={playbackProgress}
          onTogglePlay={handleTogglePlay}
          onExpand={handleExpandPlayer}
          onSeek={handleSeek}
          songTitle={currentSong.title}
          artistName={currentSong.artist}
        />
      )}

      {/* Expanded Player Modal */}
      {currentSong && (
        <Modal
          visible={isPlayerExpanded}
          animationType="slide"
          presentationStyle="overFullScreen"
          transparent={true}
        >
          <ExpandedPlayer
            mode="music"
            isPlaying={isPlaying}
            progress={playbackProgress}
            onTogglePlay={handleTogglePlay}
            onCollapse={handleCollapsePlayer}
            onSeek={handleSeek}
            songTitle={currentSong.title}
            artistName={currentSong.artist}
            albumCover={currentSong.albumCover}
            currentTime={currentTime}
            duration={duration}
          />
        </Modal>
      )}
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
  contentWrapper: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    overflow: 'visible',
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
  musicContent: {
    flex: 1,
    paddingTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
    marginBottom: 16,
    paddingHorizontal: 0,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
  },
  currentSongItem: {
    backgroundColor: '#DC2626',
  },
  albumCoverSmall: {
    width: 48,
    height: 48,
    borderRadius: 6,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  albumCoverImage: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
  },
  albumPlaceholder: {
    fontSize: 20,
    color: '#666',
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
    marginBottom: 2,
  },
  currentSongTitle: {
    color: '#fff',
  },
  songArtist: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#666',
  },
  currentSongArtist: {
    color: '#fff',
    opacity: 0.9,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playingButton: {
    backgroundColor: '#fff',
  },
});