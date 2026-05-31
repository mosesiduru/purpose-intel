"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronDown, ChevronUp, Pause, Play, Rewind, SkipBack, SkipForward, Volume2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Episode } from "@/content/types";
import { formatTimestamp } from "@/lib/format";
import { readJson, writeJson } from "@/lib/storage";
import { cn } from "@/lib/utils";

type ProgressMap = Record<string, number>;

type AudioContextValue = {
  currentEpisode: Episode | null;
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  queue: Episode[];
  playEpisode: (episode: Episode, queue?: Episode[], startAt?: number) => void;
  togglePlay: () => void;
  seek: (seconds: number) => void;
  skipBy: (seconds: number) => void;
  playNext: () => void;
  playPrevious: () => void;
};

const AudioContext = createContext<AudioContextValue | null>(null);
const progressKey = "purpose-intel-progress";

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingStartRef = useRef<number | null>(null);
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [queue, setQueue] = useState<Episode[]>([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const persistProgress = useCallback((slug: string, seconds: number) => {
    const current = readJson<ProgressMap>(progressKey, {});
    writeJson(progressKey, { ...current, [slug]: Math.floor(seconds) });
  }, []);

  const seek = useCallback(
    (seconds: number) => {
      const audio = audioRef.current;
      if (!audio) {
        return;
      }

      const next = Math.max(0, Math.min(seconds, duration || seconds));
      audio.currentTime = next;
      setCurrentTime(next);
      if (currentEpisode) {
        persistProgress(currentEpisode.slug, next);
      }
    },
    [currentEpisode, duration, persistProgress],
  );

  const playEpisode = useCallback(
    (episode: Episode, nextQueue?: Episode[], startAt?: number) => {
      if (!episode.audioUrl) {
        return;
      }

      const progress = readJson<ProgressMap>(progressKey, {});
      pendingStartRef.current = startAt ?? progress[episode.slug] ?? 0;
      setQueue(nextQueue?.length ? nextQueue : [episode]);
      setCurrentEpisode(episode);
      setExpanded(false);
      setIsPlaying(true);
    },
    [],
  );

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentEpisode) {
      return;
    }

    if (audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [currentEpisode]);

  const skipBy = useCallback(
    (seconds: number) => {
      seek(currentTime + seconds);
    },
    [currentTime, seek],
  );

  const playAtIndex = useCallback(
    (index: number) => {
      const next = queue[index];
      if (next) {
        playEpisode(next, queue);
      }
    },
    [playEpisode, queue],
  );

  const playNext = useCallback(() => {
    if (!currentEpisode || queue.length === 0) {
      return;
    }

    const index = queue.findIndex((episode) => episode.id === currentEpisode.id);
    playAtIndex((index + 1) % queue.length);
  }, [currentEpisode, playAtIndex, queue]);

  const playPrevious = useCallback(() => {
    if (!currentEpisode || queue.length === 0) {
      return;
    }

    const index = queue.findIndex((episode) => episode.id === currentEpisode.id);
    playAtIndex(index <= 0 ? queue.length - 1 : index - 1);
  }, [currentEpisode, playAtIndex, queue]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentEpisode) {
      return;
    }

    if (!currentEpisode.audioUrl) {
      return;
    }

    audio.src = currentEpisode.audioUrl;
    audio.volume = volume;
    audio.playbackRate = speed;
    audio.load();

    const onLoaded = () => {
      const startAt = pendingStartRef.current ?? 0;
      audio.currentTime = startAt;
      setCurrentTime(startAt);
      setDuration(Number.isFinite(audio.duration) ? audio.duration : (currentEpisode.duration ?? 0));
      pendingStartRef.current = null;
      if (isPlaying) {
        audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    };

    audio.addEventListener("loadedmetadata", onLoaded, { once: true });

    return () => {
      audio.removeEventListener("loadedmetadata", onLoaded);
    };
  }, [currentEpisode, isPlaying, speed, volume]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  const value = useMemo<AudioContextValue>(
    () => ({
      currentEpisode,
      currentTime,
      duration,
      isPlaying,
      queue,
      playEpisode,
      togglePlay,
      seek,
      skipBy,
      playNext,
      playPrevious,
    }),
    [currentEpisode, currentTime, duration, isPlaying, playEpisode, playNext, playPrevious, queue, seek, skipBy, togglePlay],
  );

  return (
    <AudioContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        onTimeUpdate={(event) => {
          const seconds = event.currentTarget.currentTime;
          setCurrentTime(seconds);
          if (currentEpisode) {
            persistProgress(currentEpisode.slug, seconds);
          }
        }}
        onDurationChange={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
        onEnded={playNext}
      />
      <GlobalAudioPlayer
        currentEpisode={currentEpisode}
        currentTime={currentTime}
        duration={duration || currentEpisode?.duration || 0}
        expanded={expanded}
        isPlaying={isPlaying}
        queue={queue}
        speed={speed}
        volume={volume}
        onExpandedChange={setExpanded}
        onPlayNext={playNext}
        onPlayPrevious={playPrevious}
        onSeek={seek}
        onSkipBy={skipBy}
        onSpeedChange={setSpeed}
        onTogglePlay={togglePlay}
        onVolumeChange={setVolume}
      />
    </AudioContext.Provider>
  );
}

type PlayerProps = {
  currentEpisode: Episode | null;
  currentTime: number;
  duration: number;
  expanded: boolean;
  isPlaying: boolean;
  queue: Episode[];
  speed: number;
  volume: number;
  onExpandedChange: (expanded: boolean) => void;
  onPlayNext: () => void;
  onPlayPrevious: () => void;
  onSeek: (seconds: number) => void;
  onSkipBy: (seconds: number) => void;
  onSpeedChange: (speed: number) => void;
  onTogglePlay: () => void;
  onVolumeChange: (volume: number) => void;
};

function GlobalAudioPlayer({
  currentEpisode,
  currentTime,
  duration,
  expanded,
  isPlaying,
  queue,
  speed,
  volume,
  onExpandedChange,
  onPlayNext,
  onPlayPrevious,
  onSeek,
  onSkipBy,
  onSpeedChange,
  onTogglePlay,
  onVolumeChange,
}: PlayerProps) {
  if (!currentEpisode) {
    return null;
  }

  return (
    <section className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-background/88 px-3 py-3 shadow-2xl backdrop-blur-xl">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(18rem,1fr)_auto]">
          <div className="flex min-w-0 items-center gap-3">
            <Image
              src={currentEpisode.coverImage}
              alt=""
              width={56}
              height={56}
              className="size-14 rounded-md object-cover"
            />
            <div className="min-w-0">
              <Link href={`/episodes/${currentEpisode.slug}`} className="truncate text-sm font-semibold hover:underline">
                {currentEpisode.title}
              </Link>
              <p className="truncate text-xs text-muted-foreground">
                {formatTimestamp(Math.floor(currentTime))} / {formatTimestamp(Math.floor(duration))}
              </p>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex items-center justify-center gap-2">
              <Button aria-label="Previous episode" variant="ghost" size="icon-sm" onClick={onPlayPrevious}>
                <SkipBack className="size-4" />
              </Button>
              <Button aria-label="Skip back 15 seconds" variant="ghost" size="icon-sm" onClick={() => onSkipBy(-15)}>
                <Rewind className="size-4" />
              </Button>
              <Button aria-label={isPlaying ? "Pause episode" : "Play episode"} size="icon-lg" onClick={onTogglePlay}>
                {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
              </Button>
              <Button aria-label="Skip forward 30 seconds" variant="ghost" size="icon-sm" onClick={() => onSkipBy(30)}>
                <SkipForward className="size-4" />
              </Button>
              <Button aria-label="Next episode" variant="ghost" size="icon-sm" onClick={onPlayNext}>
                <SkipForward className="size-4" />
              </Button>
            </div>
            <input
              aria-label="Episode progress"
              className="h-2 w-full accent-cyan-500"
              max={duration || 1}
              min={0}
              onChange={(event) => onSeek(Number(event.target.value))}
              type="range"
              value={Math.min(currentTime, duration || currentTime)}
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button
              aria-label={expanded ? "Collapse player" : "Expand player"}
              variant="outline"
              size="icon-sm"
              onClick={() => onExpandedChange(!expanded)}
            >
              {expanded ? <ChevronDown className="size-4" /> : <ChevronUp className="size-4" />}
            </Button>
          </div>
        </div>

        <div
          className={cn(
            "grid overflow-hidden transition-all duration-300",
            expanded ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="min-h-0">
            <div className="grid gap-4 rounded-lg border border-white/10 bg-white/5 p-4 md:grid-cols-[1fr_1fr_1.2fr]">
              <label className="flex items-center gap-3 text-sm text-muted-foreground">
                <Volume2 className="size-4" />
                <input
                  aria-label="Volume"
                  className="w-full accent-cyan-500"
                  max={1}
                  min={0}
                  onChange={(event) => onVolumeChange(Number(event.target.value))}
                  step={0.01}
                  type="range"
                  value={volume}
                />
              </label>
              <label className="flex items-center gap-3 text-sm text-muted-foreground">
                Speed
                <select
                  className="h-9 rounded-md border border-border bg-background px-3 text-foreground"
                  onChange={(event) => onSpeedChange(Number(event.target.value))}
                  value={speed}
                >
                  {[0.75, 1, 1.25, 1.5, 2].map((value) => (
                    <option key={value} value={value}>
                      {value}x
                    </option>
                  ))}
                </select>
              </label>
              <div className="min-w-0 text-sm text-muted-foreground">
                <p className="font-medium text-foreground">Queue</p>
                <p className="mt-1 truncate">
                  {queue.map((episode) => episode.title).join(" / ") || currentEpisode.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);

  if (!context) {
    throw new Error("useAudio must be used inside AudioProvider");
  }

  return context;
}
