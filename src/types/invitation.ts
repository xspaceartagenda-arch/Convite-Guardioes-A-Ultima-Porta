export interface RitualGuideline {
  id: string;
  title: string;
  content: string;
}

export interface InvitationMedia {
  logoUrl: string;
  coverImageUrl: string;
  coverVideoUrl: string;
  trailerVideoUrl: string;
  trailerPosterUrl: string;
  welcomeAudioUrl: string;
}

export interface InvitationConfig {
  institution: string;
  title: string;
  subtitle: string;
  lineage: string;
  splashWelcome: string;
  heroImpactPhrase: string;
  callingTitle: string;
  callingParagraphs: string[];
  callingQuote: string;
  date: string;
  time: string;
  location: string;
  exchangeEnergy: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  guidelines: RitualGuideline[];
  media: InvitationMedia;
}

export type AttendanceChoice = 'sim' | 'nao';
export type AyahuascaExperience = 'sim' | 'nao';

export interface RsvpInput {
  fullName: string;
  vaiComparecer: AttendanceChoice | '';
  acompanhantes: number;
  consagrouAntes: AyahuascaExperience | '';
  observacoes: string;
}
