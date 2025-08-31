import { storage } from '../config/firebase';
import { ref, uploadBytes, getDownloadURL, listAll, getMetadata } from 'firebase/storage';

export interface Song {
  id: string;
  title: string;
  artist: string;
  url: string;
  duration?: number;
  albumCover?: string;
}

// Upload a music file to Firebase Storage
export const uploadMusicFile = async (
  file: File, 
  fileName: string,
  metadata: { title: string; artist: string }
): Promise<Song> => {
  try {
    // Create a reference to the music file in Storage
    const musicRef = ref(storage, `music/${fileName}`);
    
    // Upload the file
    const snapshot = await uploadBytes(musicRef, file);
    
    // Get the download URL
    const downloadURL = await getDownloadURL(snapshot.ref);
    
    // Create song object
    const song: Song = {
      id: fileName.replace(/\.[^/.]+$/, ""), // Remove file extension
      title: metadata.title,
      artist: metadata.artist,
      url: downloadURL
    };
    
    console.log('Music file uploaded successfully:', song);
    return song;
  } catch (error) {
    console.error('Error uploading music file:', error);
    throw error;
  }
};

// Get all music files from Firebase Storage
export const getAllMusic = async (): Promise<Song[]> => {
  try {
    const musicRef = ref(storage, 'music/');
    const result = await listAll(musicRef);
    
    const songs: Song[] = [];
    
    for (const item of result.items) {
      const url = await getDownloadURL(item);
      const fileName = item.name.replace(/\.[^/.]+$/, "");
      
      // Try to get metadata
      let albumCover = null;
      let artist = 'Source Is God Collective';
      let title = fileName.replace(/[-_]/g, ' ');
      
      try {
        const metadata = await getMetadata(item);
        // Check if there's custom metadata
        if (metadata.customMetadata) {
          artist = metadata.customMetadata.artist || artist;
          title = metadata.customMetadata.title || title;
          albumCover = metadata.customMetadata.albumCover || null;
        }
      } catch (error) {
        console.log('No metadata found for:', fileName);
      }
      
      songs.push({
        id: fileName,
        title: title,
        artist: artist,
        url: url,
        albumCover: albumCover
      });
    }
    
    console.log('Retrieved music files:', songs);
    return songs;
  } catch (error) {
    console.error('Error getting music files:', error);
    return [];
  }
};

// Get a specific song by ID
export const getSong = async (songId: string): Promise<Song | null> => {
  try {
    const songs = await getAllMusic();
    return songs.find(song => song.id === songId) || null;
  } catch (error) {
    console.error('Error getting song:', error);
    return null;
  }
};