import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleMapsUrl,
  buildWhatsAppRsvpUrl,
  getEmbedVideoInfo,
  sanitizeMediaUrl,
  validateRsvpInput,
} from './invitationLogic';
import { INVITATION_CONFIG, ORGANIZER_WHATSAPP_NUMBER } from './defaultData';

test('validateRsvpInput rejects missing required fields and accepts valid attending/declining input', () => {
  const invalid = validateRsvpInput({
    fullName: 'Jo',
    vaiComparecer: '',
    acompanhantes: 0,
    consagrouAntes: '',
    observacoes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.vaiComparecer);

  const missingExpWhenAttending = validateRsvpInput({
    fullName: 'Ana Paula Ribeiro',
    vaiComparecer: 'sim',
    acompanhantes: 1,
    consagrouAntes: '',
    observacoes: '',
  });
  assert.equal(missingExpWhenAttending.valid, false);
  assert.ok(missingExpWhenAttending.errors.consagrouAntes);

  const validAttending = validateRsvpInput({
    fullName: 'Ana Paula Ribeiro',
    vaiComparecer: 'sim',
    acompanhantes: 2,
    consagrouAntes: 'sim',
    observacoes: 'Chegarei às 22h40.',
  });
  assert.equal(validAttending.valid, true);
  assert.deepEqual(validAttending.errors, {});

  const validDeclining = validateRsvpInput({
    fullName: 'Carlos Eduardo',
    vaiComparecer: 'nao',
    acompanhantes: 0,
    consagrouAntes: '',
    observacoes: 'Estarei em viagem, gratidão pelo convite.',
  });
  assert.equal(validDeclining.valid, true);
});

test('buildWhatsAppRsvpUrl encodes official organizer number, attendance, companions, and notes', () => {
  const url = buildWhatsAppRsvpUrl(
    {
      fullName: 'Lucas Andrade',
      vaiComparecer: 'sim',
      acompanhantes: 2,
      consagrouAntes: 'nao',
      observacoes: 'Primeira vez',
    },
    INVITATION_CONFIG
  );

  assert.ok(url.startsWith(`https://wa.me/${ORGANIZER_WHATSAPP_NUMBER}?text=`));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('GUARDIÕES DA ÚLTIMA PORTA'));
  assert.ok(decoded.includes('Lucas Andrade'));
  assert.ok(decoded.includes('Sim, vou comparecer'));
  assert.ok(decoded.includes('2 acompanhantes (3 pessoas no total)'));
  assert.ok(decoded.includes('Primeira vez'));
  assert.ok(decoded.includes('19/12'));
  assert.ok(decoded.includes('23h'));
  assert.ok(decoded.includes('R$ 100,00'));
});

test('buildWhatsAppRsvpUrl formats polite decline message when not attending', () => {
  const url = buildWhatsAppRsvpUrl(
    {
      fullName: 'Fernanda Souza',
      vaiComparecer: 'nao',
      acompanhantes: 0,
      consagrouAntes: '',
      observacoes: 'Nos vemos no próximo ano!',
    },
    INVITATION_CONFIG
  );

  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Fernanda Souza'));
  assert.ok(decoded.includes('Não poderei comparecer'));
  assert.ok(decoded.includes('Nos vemos no próximo ano!'));
});

test('buildGoogleMapsUrl builds encoded Google Maps link', () => {
  const url = buildGoogleMapsUrl('Rua Peri, 551 – Francisco Morato/SP');
  assert.ok(url.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.ok(decodeURIComponent(url).includes('Rua Peri, 551'));
});

test('sanitizeMediaUrl blocks unsafe schemes and permits local assets and https', () => {
  assert.equal(sanitizeMediaUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeMediaUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(
    sanitizeMediaUrl('/src/assets/images/hero_portal_guardioes_1797352429170.jpg'),
    '/src/assets/images/hero_portal_guardioes_1797352429170.jpg'
  );
  assert.equal(
    sanitizeMediaUrl('https://cdn.example.com/trailer.mp4'),
    'https://cdn.example.com/trailer.mp4'
  );
});

test('getEmbedVideoInfo parses YouTube, Vimeo, and direct video links', () => {
  assert.deepEqual(getEmbedVideoInfo('https://youtu.be/dQw4w9WgXcQ'), {
    kind: 'iframe',
    src: 'https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0',
  });
  assert.deepEqual(getEmbedVideoInfo('https://vimeo.com/123456789'), {
    kind: 'iframe',
    src: 'https://player.vimeo.com/video/123456789',
  });
});
