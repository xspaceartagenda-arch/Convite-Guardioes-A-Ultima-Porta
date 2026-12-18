import { useState } from 'react';
import { motion } from 'motion/react';
import { DoorOpen, Volume2 } from 'lucide-react';
import type { InvitationConfig } from '../types/invitation';

interface SplashPortalProps {
  config: InvitationConfig;
  onOpen: () => void;
}

export function SplashPortal({ config, onOpen }: SplashPortalProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.section
      key="splash-portal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#0A0809] px-6 py-12 text-center"
      aria-label="Portal de entrada do convite"
    >
      {/* Subtle ceremonial wine & gold portal aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(110,13,21,0.34)_0%,_rgba(26,8,12,0.68)_42%,_rgba(10,8,9,1)_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4AF37]/12 sm:h-[540px] sm:w-[540px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center">
        {/* Sacred House Crest / Logo */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-7 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border border-[#D4AF37]/45 bg-[#140B0E] p-1.5 shadow-[0_0_50px_-12px_rgba(212,175,55,0.45)] sm:h-32 sm:w-32"
        >
          {!logoError && config.media.logoUrl ? (
            <img
              src={config.media.logoUrl}
              alt={`Brasão da ${config.institution}`}
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#1A080C] text-[#D4AF37]">
              <DoorOpen className="h-11 w-11 stroke-[1.4]" aria-hidden="true" />
            </div>
          )}
        </motion.div>

        {/* Institution name as clean unboxed typography */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] sm:text-sm"
        >
          {config.institution}
        </motion.p>

        {/* Hairline divider */}
        <div
          aria-hidden="true"
          className="my-5 h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent"
        />

        {/* Event Title */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14 }}
          className="font-ceremonial max-w-lg text-balance bg-gradient-to-b from-[#F3D58D] via-[#D4AF37] to-[#B68E28] bg-clip-text text-3xl font-semibold tracking-[0.06em] text-transparent sm:text-5xl sm:leading-[1.15]"
        >
          {config.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-3 text-sm font-medium tracking-wide text-[#F5EFE6]/90 sm:text-base"
        >
          {config.subtitle}
        </motion.p>

        {/* Welcome Message */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.26 }}
          className="mt-6 max-w-md text-sm leading-relaxed text-[#C8BBAE] sm:text-base"
        >
          {config.splashWelcome}
        </motion.p>

        {/* Pulsing Golden CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34 }}
          className="mt-9 flex flex-col items-center"
        >
          <button
            type="button"
            onClick={onOpen}
            className="portal-cta-pulse inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F3D58D] to-[#D4AF37] px-9 py-3.5 text-sm font-semibold tracking-wider text-[#0A0809] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3D58D] sm:text-base whitespace-nowrap"
          >
            <DoorOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Abrir o Convite</span>
          </button>

          <p className="mt-4 inline-flex items-center justify-center gap-2 text-xs text-[#C8BBAE]/80">
            <Volume2 className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>Experiência com atabaques sutis · {config.date} às {config.time}</span>
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
