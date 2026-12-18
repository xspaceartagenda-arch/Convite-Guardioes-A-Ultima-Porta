import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { INVITATION_CONFIG } from './lib/defaultData';
import { CeremonialAudioController } from './lib/ambientAudio';
import { PortalParticles } from './components/PortalParticles';
import { SplashPortal } from './components/SplashPortal';
import { GuestInvitation } from './components/GuestInvitation';
import { FloatingAudioPlayer } from './components/FloatingAudioPlayer';

function hasAutostartFlag(): boolean {
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [portalOpened, setPortalOpened] = useState<boolean>(() => hasAutostartFlag());

  const audioRef = useRef<CeremonialAudioController | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [isMuted, setIsMuted] = useState(false);

  if (!audioRef.current) {
    audioRef.current = new CeremonialAudioController();
  }

  useEffect(() => {
    audioRef.current?.setSourceUrl(INVITATION_CONFIG.media.welcomeAudioUrl);
  }, []);

  useEffect(() => {
    return () => {
      audioRef.current?.dispose();
    };
  }, []);

  const handleOpenPortal = useCallback(async () => {
    setPortalOpened(true);
    const started = await audioRef.current?.play();
    setIsAudioPlaying(Boolean(started));
  }, []);

  const handleToggleAudio = useCallback(async () => {
    const controller = audioRef.current;
    if (!controller) return;
    if (controller.isPlaying()) {
      controller.pause();
      setIsAudioPlaying(false);
    } else {
      const started = await controller.play();
      setIsAudioPlaying(Boolean(started));
    }
  }, []);

  const handleVolumeChange = useCallback((nextVolume: number) => {
    setVolume(nextVolume);
    setIsMuted(nextVolume === 0);
    audioRef.current?.setVolume(nextVolume);
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      audioRef.current?.setMuted(next);
      return next;
    });
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#0A0809] text-[#F5EFE6]">
      <PortalParticles />

      <AnimatePresence mode="wait">
        {!portalOpened ? (
          <SplashPortal config={INVITATION_CONFIG} onOpen={() => void handleOpenPortal()} />
        ) : (
          <GuestInvitation
            config={INVITATION_CONFIG}
            isAudioPlaying={isAudioPlaying}
            onToggleAudio={() => void handleToggleAudio()}
          />
        )}
      </AnimatePresence>

      {portalOpened && (
        <FloatingAudioPlayer
          isPlaying={isAudioPlaying}
          volume={volume}
          isMuted={isMuted}
          hasCustomAudio={Boolean(INVITATION_CONFIG.media.welcomeAudioUrl)}
          onTogglePlay={() => void handleToggleAudio()}
          onVolumeChange={handleVolumeChange}
          onToggleMute={handleToggleMute}
        />
      )}
    </div>
  );
}
