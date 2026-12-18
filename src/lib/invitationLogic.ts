import type { InvitationConfig, RsvpInput } from '../types/invitation.ts';
import { ORGANIZER_WHATSAPP_NUMBER } from './defaultData.ts';

export interface RsvpValidationErrors {
  fullName?: string;
  vaiComparecer?: string;
  acompanhantes?: string;
  consagrouAntes?: string;
  observacoes?: string;
}

export function normalizeDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function validateRsvpInput(input: RsvpInput): {
  valid: boolean;
  errors: RsvpValidationErrors;
} {
  const errors: RsvpValidationErrors = {};
  const trimmedName = input.fullName.trim();

  if (trimmedName.length < 3) {
    errors.fullName = 'Informe seu nome completo (mínimo 3 caracteres).';
  }

  if (input.vaiComparecer !== 'sim' && input.vaiComparecer !== 'nao') {
    errors.vaiComparecer = 'Selecione se você vai comparecer ao ritual.';
  }

  if (input.vaiComparecer === 'sim') {
    if (!Number.isInteger(input.acompanhantes) || input.acompanhantes < 0 || input.acompanhantes > 10) {
      errors.acompanhantes = 'Informe uma quantidade válida de acompanhantes (0 a 10).';
    }
    if (input.consagrouAntes !== 'sim' && input.consagrouAntes !== 'nao') {
      errors.consagrouAntes = 'Selecione se você já consagrou Ayahuasca antes.';
    }
  }

  if (input.observacoes.trim().length > 500) {
    errors.observacoes = 'As observações devem ter no máximo 500 caracteres.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppRsvpMessage(
  rsvp: RsvpInput,
  config: Pick<InvitationConfig, 'institution' | 'title' | 'date' | 'time' | 'exchangeEnergy'>
): string {
  const attending = rsvp.vaiComparecer === 'sim';
  const notesText = rsvp.observacoes.trim() ? rsvp.observacoes.trim() : 'Nenhuma observação informada.';

  if (!attending) {
    return [
      `Olá! Recebi o convite do ritual *${config.title}* (${config.institution}).`,
      '',
      `*Nome completo:* ${rsvp.fullName.trim()}`,
      `*Presença:* Não poderei comparecer desta vez`,
      `*Observações:* ${notesText}`,
    ].join('\n');
  }

  const companionText =
    rsvp.acompanhantes === 0
      ? '0 (Somente eu)'
      : rsvp.acompanhantes === 1
        ? '1 acompanhante (2 pessoas no total)'
        : `${rsvp.acompanhantes} acompanhantes (${rsvp.acompanhantes + 1} pessoas no total)`;

  const experienceLabel =
    rsvp.consagrouAntes === 'sim' ? 'Sim, já consagrei' : 'Não, será minha primeira vez';

  return [
    `Olá! Gostaria de confirmar minha presença no ritual *${config.title}* (${config.institution}).`,
    '',
    `*Data e horário:* ${config.date} às ${config.time}`,
    `*Energia de troca:* ${config.exchangeEnergy}`,
    '',
    `*Nome completo:* ${rsvp.fullName.trim()}`,
    `*Presença:* Sim, vou comparecer`,
    `*Quantidade de acompanhantes:* ${companionText}`,
    `*Já consagrou Ayahuasca antes:* ${experienceLabel}`,
    `*Observações:* ${notesText}`,
  ].join('\n');
}

export function buildWhatsAppRsvpUrl(
  rsvp: RsvpInput,
  config: Pick<
    InvitationConfig,
    'institution' | 'title' | 'date' | 'time' | 'exchangeEnergy' | 'whatsappNumber'
  >
): string {
  const cleanNumber = normalizeDigits(config.whatsappNumber) || ORGANIZER_WHATSAPP_NUMBER;
  const message = buildWhatsAppRsvpMessage(rsvp, config);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleMapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.trim())}`;
}

export function sanitizeMediaUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/src/assets/')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export interface EmbedVideoInfo {
  kind: 'iframe' | 'video' | 'none';
  src: string;
}

export function getEmbedVideoInfo(rawUrl: string): EmbedVideoInfo {
  const safe = sanitizeMediaUrl(rawUrl);
  if (!safe) return { kind: 'none', src: '' };

  if (safe.startsWith('/src/assets/')) {
    return { kind: 'video', src: safe };
  }

  try {
    const url = new URL(safe);
    const host = url.hostname.replace(/^www\./, '');

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const videoId =
        url.searchParams.get('v') ||
        url.pathname.split('/embed/')[1] ||
        url.pathname.split('/shorts/')[1];
      if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
        return { kind: 'iframe', src: `https://www.youtube.com/embed/${videoId}?rel=0` };
      }
    }

    if (host === 'youtu.be') {
      const videoId = url.pathname.replace(/^\//, '').split('/')[0];
      if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
        return { kind: 'iframe', src: `https://www.youtube.com/embed/${videoId}?rel=0` };
      }
    }

    if (host === 'vimeo.com') {
      const match = url.pathname.match(/^\/(\d+)/);
      if (match?.[1]) {
        return { kind: 'iframe', src: `https://player.vimeo.com/video/${match[1]}` };
      }
    }
  } catch {
    return { kind: 'none', src: '' };
  }

  return { kind: 'video', src: safe };
}
