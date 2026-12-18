import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  ChevronDown,
  Clock,
  ExternalLink,
  Flame,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  Volume2,
} from 'lucide-react';
import type { InvitationConfig } from '../types/invitation';
import { buildGoogleMapsUrl, getEmbedVideoInfo, sanitizeMediaUrl } from '../lib/invitationLogic';
import { RsvpForm } from './RsvpForm';

interface GuestInvitationProps {
  config: InvitationConfig;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
}

export function GuestInvitation({
  config,
  isAudioPlaying,
  onToggleAudio,
}: GuestInvitationProps) {
  const [openGuidelineId, setOpenGuidelineId] = useState<string>(config.guidelines[0]?.id ?? '');
  const [coverImgError, setCoverImgError] = useState(false);
  const [posterImgError, setPosterImgError] = useState(false);
  const [logoImgError, setLogoImgError] = useState(false);

  const mapsUrl = buildGoogleMapsUrl(config.location);
  const directWhatsappUrl = `https://wa.me/${config.whatsappNumber.replace(/\D/g, '') || '5511999852039'}`;
  const coverVideo = getEmbedVideoInfo(config.media.coverVideoUrl);
  const trailerVideo = getEmbedVideoInfo(config.media.trailerVideoUrl);
  const safeCoverImage = sanitizeMediaUrl(config.media.coverImageUrl);
  const safePosterImage = sanitizeMediaUrl(config.media.trailerPosterUrl);
  const safeLogoImage = sanitizeMediaUrl(config.media.logoUrl);

  return (
    <motion.div
      key="guest-invitation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 min-h-screen w-full bg-[#0A0809] text-[#F5EFE6]"
    >
      {/* Top Bar Contract: strictly 3 zones separated by gap-8 on desktop */}
      <header className="sticky top-0 z-30 border-b border-[#D4AF37]/15 bg-[#0A0809]/88 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:gap-8 lg:px-8">
          <a
            href="#inicio"
            className="font-ceremonial min-w-0 truncate text-xs font-semibold tracking-wider text-[#F3D58D] whitespace-nowrap sm:text-base"
          >
            Casa de Cura Mãe Maria
          </a>

          <nav
            aria-label="Navegação do convite"
            className="hidden items-center gap-6 text-sm text-[#C8BBAE] md:flex"
          >
            <a
              href="#chamado"
              className="transition-colors hover:text-[#F3D58D] whitespace-nowrap shrink-0"
            >
              O Chamado
            </a>
            <a
              href="#informacoes"
              className="transition-colors hover:text-[#F3D58D] whitespace-nowrap shrink-0"
            >
              Informações
            </a>
            <a
              href="#orientacoes"
              className="transition-colors hover:text-[#F3D58D] whitespace-nowrap shrink-0"
            >
              Orientações
            </a>
            <a
              href="#presenca"
              className="transition-colors hover:text-[#F3D58D] whitespace-nowrap shrink-0"
            >
              Presença
            </a>
          </nav>

          <a
            href="#presenca"
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#D4AF37] px-3 py-2 text-xs font-semibold text-[#0A0809] transition-colors hover:bg-[#F3D58D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D58D] sm:px-4 whitespace-nowrap shrink-0"
          >
            Confirmar Presença
          </a>
        </div>
      </header>

      <main id="inicio">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#D4AF37]/15">
          {/* Background media (subtle looping video or generated cover artwork) */}
          <div aria-hidden="true" className="absolute inset-0 z-0">
            {coverVideo.kind === 'video' ? (
              <video
                src={coverVideo.src}
                poster={safeCoverImage}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover opacity-55"
              />
            ) : !coverImgError && safeCoverImage ? (
              <img
                src={safeCoverImage}
                alt="Portal sagrado da passagem de ano ladeado por Exu e Pombagira"
                referrerPolicy="no-referrer"
                onError={() => setCoverImgError(true)}
                className="h-full w-full object-cover object-center opacity-70"
              />
            ) : (
              <div className="h-full w-full bg-[radial-gradient(ellipse_at_top,_#6E0D15_0%,_#1A080C_48%,_#0A0809_100%)]" />
            )}
            {/* Measured contrast scrim preserving Exu, Pombagira, and central portal visibility */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A0809]/68 via-[#0A0809]/48 to-[#0A0809]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(10,8,9,0.52)_0%,_rgba(10,8,9,0.22)_58%,_rgba(10,8,9,0.72)_100%)]" />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              {!logoImgError && safeLogoImage && (
                <div className="mb-6 h-18 w-18 overflow-hidden rounded-full border border-[#D4AF37]/45 bg-[#140B0E] p-1 shadow-[0_0_32px_-8px_rgba(212,175,55,0.45)] sm:h-20 sm:w-20">
                  <img
                    src={safeLogoImage}
                    alt={`Logo ${config.institution}`}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoImgError(true)}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
              )}

              <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37] sm:text-sm">
                {config.institution}
              </p>

              <h1 className="font-ceremonial mt-4 text-balance bg-gradient-to-b from-[#F5EFE6] via-[#F3D58D] to-[#D4AF37] bg-clip-text text-4xl font-semibold tracking-[0.05em] text-transparent sm:text-5xl lg:text-6xl lg:leading-[1.12]">
                {config.title}
              </h1>

              <p className="mt-4 text-base font-medium text-[#F5EFE6] sm:text-lg">
                {config.subtitle}
              </p>

              <p className="mt-2 text-sm text-[#D4AF37]/95 sm:text-base">{config.lineage}</p>

              <div
                aria-hidden="true"
                className="my-6 h-px w-28 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent"
              />

              <p className="max-w-2xl text-sm leading-relaxed text-[#F5EFE6]/88 sm:text-base sm:leading-relaxed">
                {config.heroImpactPhrase}
              </p>

              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
                <a
                  href="#presenca"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F3D58D] to-[#D4AF37] px-8 py-3.5 text-sm font-semibold text-[#0A0809] shadow-[0_12px_32px_-10px_rgba(212,175,55,0.5)] transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D58D] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Confirmar minha presença</span>
                </a>
              </div>

              {/* Unboxed operational summary strip */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-[#C8BBAE] sm:text-sm tabular-nums">
                <span className="font-medium text-[#F5EFE6]">{config.date}</span>
                <span aria-hidden="true" className="text-[#D4AF37]/60">
                  ·
                </span>
                <span className="font-medium text-[#F5EFE6]">{config.time}</span>
                <span aria-hidden="true" className="text-[#D4AF37]/60">
                  ·
                </span>
                <span>{config.location}</span>
                <span aria-hidden="true" className="text-[#D4AF37]/60">
                  ·
                </span>
                <span className="font-medium text-[#F3D58D]">{config.exchangeEnergy}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Seção do Propósito (O Chamado) + Trailer do Ritual */}
        <section
          id="chamado"
          className="border-b border-[#D4AF37]/12 bg-gradient-to-b from-[#0A0809] via-[#12070A] to-[#0A0809] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Poetic Narrative */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium tracking-[0.18em] text-[#D4AF37]">
                  O Chamado
                </p>
                <h2 className="font-ceremonial mt-2.5 text-balance text-2xl font-semibold text-[#F5EFE6] sm:text-3xl">
                  {config.callingTitle}
                </h2>

                <div className="mt-6 space-y-4 text-sm leading-7 text-[#C8BBAE] sm:text-base sm:leading-8">
                  {config.callingParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Ceremonial pull quote with hairline top/bottom dividers */}
                <blockquote className="mt-8 border-y border-[#D4AF37]/25 py-5">
                  <p className="font-ceremonial text-base italic leading-relaxed text-[#F3D58D] sm:text-lg">
                    “{config.callingQuote}”
                  </p>
                </blockquote>
              </div>

              {/* Trailer do Ritual / Visual Atmospheric Showcase */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#140B0E]">
                  <div className="relative aspect-video w-full bg-[#0A0809]">
                    {trailerVideo.kind === 'iframe' ? (
                      <iframe
                        src={trailerVideo.src}
                        title="Trailer do Ritual Guardiões da Última Porta"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    ) : trailerVideo.kind === 'video' ? (
                      <video
                        src={trailerVideo.src}
                        poster={safePosterImage}
                        controls
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <>
                        {!posterImgError && safePosterImage ? (
                          <img
                            src={safePosterImage}
                            alt="Exu e Pombagira guardiões diante da porta de passagem de um ano para o outro"
                            referrerPolicy="no-referrer"
                            onError={() => setPosterImgError(true)}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full bg-[radial-gradient(circle_at_center,_#6E0D15_0%,_#1A080C_60%,_#0A0809_100%)]" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0809]/92 via-[#0A0809]/25 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-end p-5 sm:p-6">
                          <p className="text-xs font-medium tracking-[0.16em] text-[#D4AF37]">
                            Exu e Pombagira · A Última Porta
                          </p>
                          <p className="font-ceremonial mt-1 text-lg text-[#F5EFE6]">
                            A passagem de um ciclo para o novo ano
                          </p>
                          <button
                            type="button"
                            onClick={onToggleAudio}
                            className="mt-3.5 inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-[#D4AF37]/45 bg-[#140B0E]/85 px-4 py-2 text-xs font-medium text-[#F3D58D] backdrop-blur-sm transition-colors hover:bg-[#D4AF37]/20 focus-visible:outline-2 focus-visible:outline-[#F3D58D] whitespace-nowrap"
                          >
                            {isAudioPlaying ? (
                              <>
                                <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
                                <span>Pausar tambores do ritual</span>
                              </>
                            ) : (
                              <>
                                <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                                <span>Ouvir tambores do ritual</span>
                              </>
                            )}
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-[#D4AF37]/15 px-5 py-3.5 text-xs text-[#C8BBAE]">
                    <span>
                      {trailerVideo.kind === 'none'
                        ? 'Na força de Exu e Pombagira · Passagem para o novo ano'
                        : 'Trailer Oficial · Guardiões da Última Porta'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#D4AF37] whitespace-nowrap">
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{config.date} · {config.time}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bloco de Informações Essenciais */}
        <section id="informacoes" className="border-b border-[#D4AF37]/12 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#D4AF37]">
                Informações Essenciais
              </p>
              <h2 className="font-ceremonial mt-2 text-2xl font-semibold text-[#F5EFE6] sm:text-3xl">
                Detalhes do Encontro
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#C8BBAE] sm:text-base">
                Organize sua chegada com tranquilidade para vivenciar cada etapa deste trabalho com
                presença e recolhimento.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {/* Data */}
              <article className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/20 bg-[#140B0E] p-6">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#1A080C] text-[#D4AF37]">
                    <Calendar className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xs font-medium tracking-[0.14em] text-[#C8BBAE]">
                    Data do Ritual
                  </h3>
                  <p className="font-ceremonial mt-1.5 text-2xl font-semibold text-[#F3D58D] tabular-nums">
                    {config.date}
                  </p>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#C8BBAE]">
                  Último trabalho espiritual do ano na Casa de Cura Mãe Maria.
                </p>
              </article>

              {/* Horário */}
              <article className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/20 bg-[#140B0E] p-6">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#1A080C] text-[#D4AF37]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xs font-medium tracking-[0.14em] text-[#C8BBAE]">
                    Horário de Início
                  </h3>
                  <p className="font-ceremonial mt-1.5 text-2xl font-semibold text-[#F3D58D] tabular-nums">
                    {config.time}
                  </p>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#C8BBAE]">
                  Recomendamos chegar 20 minutos antes para recepção e acolhimento.
                </p>
              </article>

              {/* Local */}
              <article className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/20 bg-[#140B0E] p-6">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#1A080C] text-[#D4AF37]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xs font-medium tracking-[0.14em] text-[#C8BBAE]">
                    Local
                  </h3>
                  <p className="mt-1.5 text-base font-semibold leading-snug text-[#F5EFE6]">
                    {config.location}
                  </p>
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/35 bg-[#1A080C] px-4 py-2 text-xs font-semibold text-[#F3D58D] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 focus-visible:outline-2 focus-visible:outline-[#F3D58D] whitespace-nowrap"
                >
                  <span>Abrir no Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </article>

              {/* Energia de troca */}
              <article className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/20 bg-[#140B0E] p-6">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#1A080C] text-[#D4AF37]">
                    <Flame className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xs font-medium tracking-[0.14em] text-[#C8BBAE]">
                    Energia de Troca
                  </h3>
                  <p className="font-ceremonial mt-1.5 text-2xl font-semibold text-[#F3D58D] tabular-nums">
                    {config.exchangeEnergy}
                  </p>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#C8BBAE]">
                  Contribuição destinada à manutenção da Casa e preparo da medicina.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Accordion: Orientações para o Ritual */}
        <section
          id="orientacoes"
          className="border-b border-[#D4AF37]/12 bg-[#12070A]/65 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-medium tracking-[0.18em] text-[#D4AF37]">
                Preparo e Cuidado
              </p>
              <h2 className="font-ceremonial mt-2 text-2xl font-semibold text-[#F5EFE6] sm:text-3xl">
                Orientações para o Ritual
              </h2>
              <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#C8BBAE] sm:text-base">
                O preparo começa antes de cruzar o portão. Leia com atenção cada recomendação para
                receber a medicina com segurança e serenidade.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#D4AF37]/18 rounded-2xl border border-[#D4AF37]/22 bg-[#140B0E]">
              {config.guidelines.map((item) => {
                const isOpen = openGuidelineId === item.id;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`guideline-panel-${item.id}`}
                        onClick={() => setOpenGuidelineId(isOpen ? '' : item.id)}
                        className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.02] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F3D58D] sm:px-7"
                      >
                        <span className="text-sm font-semibold text-[#F5EFE6] sm:text-base">
                          {item.title}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-5 w-5 shrink-0 text-[#D4AF37] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={`guideline-panel-${item.id}`}
                        className="px-5 pt-0 pb-5 text-sm leading-relaxed text-[#C8BBAE] sm:px-7 sm:pb-6 sm:text-base sm:leading-7"
                      >
                        {item.content}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Formulário de Confirmação de Presença (RSVP via WhatsApp) */}
        <section id="presenca" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.18em] text-[#D4AF37]">
                  Confirmação de Presença
                </p>
                <h2 className="font-ceremonial mt-2.5 text-balance text-2xl font-semibold text-[#F5EFE6] sm:text-3xl">
                  Reserve seu lugar na travessia
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#C8BBAE] sm:text-base">
                  Preencha seus dados para registrar sua presença na lista da Casa de Cura Mãe
                  Maria e enviar automaticamente sua mensagem de confirmação no WhatsApp oficial.
                </p>

                <div className="mt-8 space-y-3 border-t border-[#D4AF37]/18 pt-6 text-sm text-[#C8BBAE]">
                  <p className="font-medium text-[#F5EFE6]">WhatsApp para reservas e dúvidas</p>
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-[#F3D58D] transition-colors hover:text-[#F5EFE6]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>{config.whatsappDisplay}</span>
                  </a>
                  <p className="text-xs leading-relaxed text-[#C8BBAE]/80">
                    Vagas organizadas com zelo para manter a harmonia e o cuidado individual durante
                    todo o ritual.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <RsvpForm config={config} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#D4AF37]/15 bg-[#080607] pt-10 pb-28">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="space-y-1">
            <p className="font-ceremonial text-sm font-medium text-[#F3D58D]">
              {config.institution}
            </p>
            <p className="text-xs text-[#C8BBAE]/80">
              {config.location} · {config.date} às {config.time}
            </p>
          </div>

          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#F3D58D] transition-colors hover:text-[#F5EFE6] focus-visible:outline-2 focus-visible:outline-[#F3D58D] whitespace-nowrap"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>WhatsApp {config.whatsappDisplay}</span>
          </a>
        </div>
      </footer>
    </motion.div>
  );
}
