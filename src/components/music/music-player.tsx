
'use client';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useMusicPlayer } from '@/context/MusicPlayerContext';
import { Music, Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function formatTime(seconds: number) {
    if (isNaN(seconds) || seconds < 0) {
        return '0:00';
    }
  const floorSeconds = Math.floor(seconds);
  const min = Math.floor(floorSeconds / 60);
  const sec = floorSeconds % 60;
  return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

export function MusicPlayer() {
  const {
    currentTrack,
    isPlaying,
    progress,
    togglePlay,
    playNext,
    playPrevious,
    handleSeek,
    audioElement,
  } = useMusicPlayer();

  const coverImage = PlaceHolderImages.find(
    (img) => img.id === currentTrack?.coverArtId
  );

  const duration = audioElement?.duration || 0;
  const currentTime = audioElement?.currentTime || 0;


  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon">
          <Music className="h-5 w-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Lecteur de musique</h4>
            <p className="text-sm text-muted-foreground">
              Écoutez vos morceaux préférés.
            </p>
          </div>
          {currentTrack ? (
            <div className="grid gap-2">
              <div className="flex items-center gap-4">
                {coverImage && (
                  <Image
                    src={coverImage.imageUrl}
                    alt={currentTrack.title}
                    width={56}
                    height={56}
                    className="rounded-md"
                  />
                )}
                <div className="flex-1 overflow-hidden">
                  <p className="font-semibold truncate">{currentTrack.title}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    {currentTrack.artist}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 items-center gap-2">
                <Slider
                  value={[progress]}
                  max={100}
                  step={1}
                  onValueChange={(value) => handleSeek(value[0])}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={playPrevious}
                >
                  <SkipBack className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={togglePlay}>
                  {isPlaying ? (
                    <Pause className="h-5 w-5" />
                  ) : (
                    <Play className="h-5 w-5" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={playNext}
                >
                  <SkipForward className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
             <div className="text-center text-sm text-muted-foreground py-8">
                Aucune musique en cours de lecture.
             </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
