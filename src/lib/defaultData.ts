import type { InvitationConfig } from '../types/invitation.ts';

// ============================================================================
// CONFIGURAÇÃO DO WHATSAPP OFICIAL DO ORGANIZADOR (Edite facilmente aqui)
// Formato somente números com DDI do Brasil (55) + DDD + Número
// ============================================================================
export const ORGANIZER_WHATSAPP_NUMBER = '5511999852039';
export const ORGANIZER_WHATSAPP_DISPLAY = '(11) 99985-2039';

export const INVITATION_CONFIG: InvitationConfig = {
  institution: 'Casa de Cura Mãe Maria – Centro Ayahuasqueiro',
  title: 'GUARDIÕES DA ÚLTIMA PORTA',
  subtitle: 'Ritual com Ayahuasca • Último Ritual do Ano',
  lineage: 'Na força dos Guardiões • Encerramento e Início de Ciclo',
  splashWelcome:
    'Respire fundo e silencie o coração. Você foi convidado para atravessar a última porta deste ano na firmeza dos Guardiões.',
  heroImpactPhrase:
    'Uma noite sagrada para agradecer o que se cumpre, limpar a estrada e cruzar o limiar do novo ciclo sob proteção, firmeza e luz.',
  callingTitle: 'O Chamado da Travessia',
  callingParagraphs: [
    'Chegamos ao último portal do ano. Antes que o novo ciclo se anuncie, somos chamados a recolher os passos, honrar cada aprendizado vivido e entregar ao fogo sagrado aquilo que já não precisa caminhar conosco.',
    'Na firmeza dos Guardiões e na sabedoria da sagrada medicina da Ayahuasca, abrimos este trabalho espiritual para limpar os caminhos, fortalecer a coragem interior e alinhar corpo, mente e espírito com clareza, verdade e proteção.',
    'Que cada irmão e irmã que cruzar esta porta sinta o amparo da Casa de Cura Mãe Maria, despertando o novo ano com o coração leve, os caminhos abertos e a luz acesa no peito.',
  ],
  callingQuote:
    'Onde um ciclo se fecha em consciência, uma nova estrada se ilumina em proteção.',
  date: '19/12',
  time: '23h',
  location: 'Rua Peri, 551 – Francisco Morato/SP',
  exchangeEnergy: 'R$ 100,00',
  whatsappDisplay: ORGANIZER_WHATSAPP_DISPLAY,
  whatsappNumber: ORGANIZER_WHATSAPP_NUMBER,
  guidelines: [
    {
      id: 'dieta-preparo',
      title: 'Alimentação leve e preparo físico',
      content:
        'Nos 2 dias anteriores ao ritual, dê preferência a refeições naturais e leves (frutas, legumes, grãos e chás). Evite carnes vermelhas, carne suína, excesso de açúcar, frituras, bebidas alcoólicas e estimulantes fortes. No dia 19/12, faça uma refeição leve até no máximo 4 horas antes do início às 23h.',
    },
    {
      id: 'vestimenta',
      title: 'Vestimenta confortável e respeito ao espaço',
      content:
        'Venha com roupas confortáveis, preferencialmente em tons claros ou neutros, adequadas para permanecer sentado ou em recolhimento durante a madrugada. Traga um agasalho quente e meias confortáveis, pois a temperatura costuma cair durante o trabalho.',
    },
    {
      id: 'itens-levar',
      title: 'Itens recomendados para levar',
      content:
        'Traga sua garrafa de água pessoal, um cobertor ou manta individual, lenços de papel, repelente suave e um caderno caso deseje registrar percepções após o encerramento. O espaço conta com estrutura preparada para acolher seu descanso com segurança.',
    },
    {
      id: 'saude-medicamentos',
      title: 'Saúde, medicamentos e chegada antecipada',
      content:
        'Caso faça uso contínuo de medicamentos (especialmente antidepressivos ou ansiolíticos) ou possua condições cardíacas/psiquiátricas, informe obrigatoriamente nas observações do formulário antes da confirmação. Recomendamos chegar com 20 minutos de antecedência para acolhimento e silêncio inicial.',
    },
  ],
  media: {
    logoUrl: '/src/assets/images/sacred_emblem_logo_1797351327804.jpg',
    coverImageUrl: '/src/assets/images/hero_portal_guardioes_1797352429170.jpg',
    coverVideoUrl: '',
    trailerVideoUrl: '',
    trailerPosterUrl: '/src/assets/images/guardioes_passagem_1797352429919.jpg',
    welcomeAudioUrl: '',
  },
};
