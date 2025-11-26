
'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  ReactNode,
  useCallback,
} from 'react';
import type { MusicTrack } from '@/lib/types';
import { musicCategories } from '@/lib/mock-data';

interface MusicPlayerContextType {
  playlist: MusicTrack[];
  currentTrack: MusicTrack | null;
  currentTrackIndex: number | null;
  isPlaying: boolean;
  progress: number;
  setPlaylist: (tracks: MusicTrack[]) => void;
  playTrack: (trackId: number) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrevious: () => void;
  handleSeek: (progress: number) => void;
  audioElement: HTMLAudioElement | null;
}

const MusicPlayerContext = createContext<MusicPlayerContextType | undefined>(
  undefined
);

export function useMusicPlayer() {
  const context = useContext(MusicPlayerContext);
  if (!context) {
    throw new Error(
      'useMusicPlayer must be used within a MusicPlayerProvider'
    );
  }
  return context;
}

interface MusicPlayerProviderProps {
  children: ReactNode;
}

export function MusicPlayerProvider({ children }: MusicPlayerProviderProps) {
  const [playlist, setPlaylist] = useState<MusicTrack[]>([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // Percentage
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = currentTrackIndex !== null ? playlist[currentTrackIndex] : null;

  const playTrack = useCallback((trackId: number) => {
    const trackIndex = playlist.findIndex((t) => t.id === trackId);
    if (trackIndex !== -1) {
      const trackToPlay = playlist[trackIndex];
      // Only set track if it has a valid URL
      if(trackToPlay.url) {
        setCurrentTrackIndex(trackIndex);
        setIsPlaying(true);
      }
    }
  }, [playlist]);

  const playNext = useCallback(() => {
    if (currentTrackIndex !== null) {
        // Find the next track with a valid URL
        let nextIndex = currentTrackIndex + 1;
        while(nextIndex < playlist.length && !playlist[nextIndex].url) {
            nextIndex++;
        }
        // If we found a valid track, play it. Otherwise, loop to the beginning.
        if (nextIndex < playlist.length) {
            playTrack(playlist[nextIndex].id);
        } else {
             // Loop back to start to find first valid track
            let firstValidIndex = playlist.findIndex(t => t.url);
            if(firstValidIndex !== -1) {
                playTrack(playlist[firstValidIndex].id);
            } else {
                setIsPlaying(false); // No valid tracks to play
            }
        }
    }
  }, [currentTrackIndex, playlist, playTrack]);

  const playPrevious = () => {
    if (currentTrackIndex !== null) {
      // Find the previous track with a valid URL
      let prevIndex = currentTrackIndex - 1;
      while(prevIndex >= 0 && !playlist[prevIndex].url) {
        prevIndex--;
      }
      // If we found a valid track, play it. Otherwise, loop to the end.
      if (prevIndex >= 0) {
        playTrack(playlist[prevIndex].id);
      } else {
        // Loop to end to find last valid track
        let lastValidIndex = playlist.map(t => !!t.url).lastIndexOf(true);
        if(lastValidIndex !== -1) {
            playTrack(playlist[lastValidIndex].id);
        } else {
            setIsPlaying(false); // No valid tracks to play
        }
      }
    }
  };

  useEffect(() => {
    // We only want to create the audio element once on the client
    if (typeof window !== 'undefined' && !audioRef.current) {
        audioRef.current = new Audio();
    }
  }, []);


   // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
        if (audio.duration && isFinite(audio.duration)) {
            setProgress((audio.currentTime / audio.duration) * 100);
        }
    };
    const handleEnded = () => playNext();
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('ended', handleEnded);
        audio.removeEventListener('play', handlePlay);
        audio.removeEventListener('pause', handlePause);
    };
  }, [playNext]);

  // Effect to handle changing tracks
  useEffect(() => {
    const audio = audioRef.current;
    if (audio && currentTrack?.url) {
      if (audio.src !== window.location.origin + currentTrack.url) {
        audio.src = currentTrack.url;
      }
      if (isPlaying) {
        audio.play().catch(e => console.error("Error playing audio:", e));
      } else {
        audio.pause();
      }
    } else if (audio && !currentTrack?.url) {
        // If track has no URL, ensure we are paused and cleared
        audio.pause();
        if (audio.src) {
           audio.removeAttribute('src');
        }
    }
  }, [currentTrack, isPlaying]);


  const togglePlay = () => {
    if (currentTrack && currentTrack.url) {
        setIsPlaying(!isPlaying);
    } else if (playlist.length > 0) {
        // If nothing is playing, find the first playable track and start it
        const firstPlayableTrackIndex = playlist.findIndex(t => t.url);
        if (firstPlayableTrackIndex !== -1) {
            setCurrentTrackIndex(firstPlayableTrackIndex);
            setIsPlaying(true);
        }
    }
  };

  const handleSeek = (newProgress: number) => {
    const audio = audioRef.current;
    if (audio && currentTrack && isFinite(audio.duration)) {
        const newTime = (newProgress / 100) * audio.duration;
        if(isFinite(newTime)) {
            audio.currentTime = newTime;
        }
    }
  };
  
  useEffect(() => {
    // Set a default playlist on mount
    const defaultPlaylist = musicCategories.flatMap(cat => cat.tracks);
    setPlaylist(defaultPlaylist);
  }, []);

  const value = {
    playlist,
    currentTrack,
    currentTrackIndex,
    isPlaying,
    progress,
    setPlaylist,
    playTrack,
    togglePlay,
    playNext,
    playPrevious,
    handleSeek,
    audioElement: audioRef.current,
  };

  return (
    <MusicPlayerContext.Provider value={value}>
      {children}
    </MusicPlayerContext.Provider>
  );
}
