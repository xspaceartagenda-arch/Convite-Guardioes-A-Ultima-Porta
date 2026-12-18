import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface FloatingAudioPlayerProps {
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  hasCustomAudio: boolean;
  onTogglePlay: () => void;
  onVolumeChange: (value: number) => void;
  onToggleMute: () => void;
}

export function FloatingAudioPlayer({
  isPlaying,
  volume,
  isMuted,
  hasCustomAudio,
  onTogglePlay,
  onVolumeChange,
  onToggleMute,
}: FloatingAudioPlayerProps) {
  return (
    <aside
      aria-label="Player de áudio do convite"
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-2xl border border-[#D4AF37]/30 bg-[#140B0E]/92 px-3 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md"
    >
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pausar áudio do convite' : 'Reproduzir áudio do convite'}
        className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F3D58D] transition-colors hover:bg-[#D4AF37]/25 focus-visible:outline-2 focus-visible:outline-[#F3D58D]"
      >
        {isPlaying ? (
          <Pause className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4 translate-x-0.5" aria-hidden="true" />
        )}
      </button>

      <div className="hidden flex-col pr-1 sm:flex">
        <span className="text-xs font-medium text-[#F5EFE6] whitespace-nowrap">
          {hasCustomAudio ? 'Áudio da Casa' : 'Atabaques · Ritual'}
        </span>
        <span className="text-[11px] text-[#C8BBAE] whitespace-nowrap">
          {isPlaying ? 'Reproduzindo' : 'Pausado'}
        </span>
      </div>

      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted || volume === 0 ? 'Ativar som' : 'Silenciar áudio'}
        className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl text-[#C8BBAE] transition-colors hover:bg-white/5 hover:text-[#F3D58D] focus-visible:outline-2 focus-visible:outline-[#F3D58D]"
      >
        {isMuted || volume === 0 ? (
          <VolumeX className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Volume2 className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={isMuted ? 0 : volume}
        onChange={(e) => onVolumeChange(Number(e.target.value))}
        aria-label="Volume do áudio"
        className="h-1.5 w-16 cursor-pointer accent-[#D4AF37] sm:w-20"
      />
    </aside>
  );
}
