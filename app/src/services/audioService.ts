import { Audio, AVPlaybackStatus } from 'expo-av';
import { Song } from './musicService';
import * as FileSystem from 'expo-file-system';

export class AudioService {
  private sound: Audio.Sound | null = null;
  private currentSong: Song | null = null;
  private isLoaded = false;
  private albumArt: string | null = null;
  
  // Callbacks
  public onPlaybackStatusUpdate?: (status: {
    isPlaying: boolean;
    position: number;
    duration: number;
    progress: number; // 0-1
    albumArt?: string;
  }) => void;

  constructor() {
    // Configure audio session
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    });
  }

  async loadSong(song: Song): Promise<void> {
    try {
      // Unload previous song
      if (this.sound) {
        await this.sound.unloadAsync();
        this.sound = null;
        this.isLoaded = false;
        this.albumArt = null;
      }

      // Load new song
      console.log('Loading song:', song.title, 'URL:', song.url);
      const { sound } = await Audio.Sound.createAsync(
        { uri: song.url },
        { shouldPlay: false },
        this.onPlaybackStatusUpdate_
      );

      this.sound = sound;
      this.currentSong = song;
      this.isLoaded = true;
      
      // Try to extract album art
      await this.extractAlbumArt(song.url);
      
      console.log('Song loaded successfully');
    } catch (error) {
      console.error('Error loading song:', error);
      throw error;
    }
  }

  private async extractAlbumArt(audioUrl: string): Promise<void> {
    try {
      // For now, we'll use the song's existing albumCover if available
      // In a real implementation, you might want to use a metadata extraction library
      // or extract from the audio file directly
      this.albumArt = this.currentSong?.albumCover || null;
      
      // Placeholder for now - you could implement actual metadata extraction here
      console.log('Album art extraction attempted for:', this.currentSong?.title);
    } catch (error) {
      console.log('Could not extract album art:', error);
      this.albumArt = null;
    }
  }

  async play(): Promise<void> {
    if (!this.sound || !this.isLoaded) {
      throw new Error('No song loaded');
    }
    
    try {
      await this.sound.playAsync();
      console.log('Playing:', this.currentSong?.title);
    } catch (error) {
      console.error('Error playing song:', error);
      throw error;
    }
  }

  async pause(): Promise<void> {
    if (!this.sound || !this.isLoaded) return;
    
    try {
      await this.sound.pauseAsync();
      console.log('Paused:', this.currentSong?.title);
    } catch (error) {
      console.error('Error pausing song:', error);
    }
  }

  async seekTo(position: number): Promise<void> {
    if (!this.sound || !this.isLoaded) return;
    
    try {
      const status = await this.sound.getStatusAsync();
      if (status.isLoaded && status.durationMillis) {
        const positionMillis = position * status.durationMillis;
        await this.sound.setPositionAsync(positionMillis);
        console.log('Seeked to:', Math.round(position * 100), '%');
      }
    } catch (error) {
      console.error('Error seeking:', error);
    }
  }

  async skipBackward(seconds: number = 15): Promise<void> {
    if (!this.sound || !this.isLoaded) return;
    
    try {
      const status = await this.sound.getStatusAsync();
      if (status.isLoaded && status.durationMillis) {
        const currentPosition = status.positionMillis || 0;
        const newPosition = Math.max(0, currentPosition - (seconds * 1000));
        await this.sound.setPositionAsync(newPosition);
        console.log(`Skipped back ${seconds} seconds`);
      }
    } catch (error) {
      console.error('Error skipping backward:', error);
    }
  }

  async skipForward(seconds: number = 15): Promise<void> {
    if (!this.sound || !this.isLoaded) return;
    
    try {
      const status = await this.sound.getStatusAsync();
      if (status.isLoaded && status.durationMillis) {
        const currentPosition = status.positionMillis || 0;
        const newPosition = Math.min(status.durationMillis, currentPosition + (seconds * 1000));
        await this.sound.setPositionAsync(newPosition);
        console.log(`Skipped forward ${seconds} seconds`);
      }
    } catch (error) {
      console.error('Error skipping forward:', error);
    }
  }

  async seekToBeginning(): Promise<void> {
    await this.seekTo(0);
  }

  async seekToEnd(): Promise<void> {
    await this.seekTo(1);
  }

  private onPlaybackStatusUpdate_ = (status: AVPlaybackStatus) => {
    if (status.isLoaded && this.onPlaybackStatusUpdate) {
      const position = status.positionMillis || 0;
      const duration = status.durationMillis || 1;
      const progress = duration > 0 ? position / duration : 0;

      this.onPlaybackStatusUpdate({
        isPlaying: status.isPlaying || false,
        position: position / 1000, // Convert to seconds
        duration: duration / 1000, // Convert to seconds
        progress: Math.min(1, Math.max(0, progress)), // Ensure 0-1 range
        albumArt: this.albumArt,
      });
    }
  };

  getAlbumArt(): string | null {
    return this.albumArt;
  }

  getCurrentSong(): Song | null {
    return this.currentSong;
  }

  async cleanup(): Promise<void> {
    if (this.sound) {
      await this.sound.unloadAsync();
      this.sound = null;
      this.currentSong = null;
      this.isLoaded = false;
    }
  }
}

// Format time in MM:SS format
export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

// Singleton instance
export const audioService = new AudioService();