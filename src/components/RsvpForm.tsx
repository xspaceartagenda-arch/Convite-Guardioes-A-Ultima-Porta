import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  Send,
} from 'lucide-react';
import type { InvitationConfig, RsvpInput } from '../types/invitation';
import {
  buildWhatsAppRsvpMessage,
  buildWhatsAppRsvpUrl,
  validateRsvpInput,
  type RsvpValidationErrors,
} from '../lib/invitationLogic';

interface RsvpFormProps {
  config: InvitationConfig;
}

export function RsvpForm({ config }: RsvpFormProps) {
  const [form, setForm] = useState<RsvpInput>({
    fullName: '',
    vaiComparecer: 'sim',
    acompanhantes: 0,
    consagrouAntes: '',
    observacoes: '',
  });
  const [errors, setErrors] = useState<RsvpValidationErrors>({});
  const [submittedRsvp, setSubmittedRsvp] = useState<RsvpInput | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateRsvpInput(form);
    setErrors(validation.errors);
    if (!validation.valid) return;

    const snapshot: RsvpInput = {
      ...form,
      fullName: form.fullName.trim(),
      observacoes: form.observacoes.trim(),
      acompanhantes: form.vaiComparecer === 'sim' ? form.acompanhantes : 0,
    };

    setSubmittedRsvp(snapshot);

    // Redirect guest directly to WhatsApp with encoded pre-formatted message
    const whatsappUrl = buildWhatsAppRsvpUrl(snapshot, config);
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopyMessage = async () => {
    if (!submittedRsvp) return;
    const msg = buildWhatsAppRsvpMessage(submittedRsvp, config);
    try {
      await navigator.clipboard.writeText(msg);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // clipboard unavailable in restricted browser context
    }
  };

  const handleReset = () => {
    setSubmittedRsvp(null);
    setForm({
      fullName: '',
      vaiComparecer: 'sim',
      acompanhantes: 0,
      consagrouAntes: '',
      observacoes: '',
    });
    setErrors({});
  };

  if (submittedRsvp) {
    const whatsappUrl = buildWhatsAppRsvpUrl(submittedRsvp, config);
    const formattedMessage = buildWhatsAppRsvpMessage(submittedRsvp, config);
    const attending = submittedRsvp.vaiComparecer === 'sim';

    return (
      <div
        className="rounded-2xl border border-[#D4AF37]/40 bg-[#140B0E] p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#F3D58D]" aria-hidden="true" />
          <div>
            <h3 className="font-ceremonial text-xl font-semibold text-[#F3D58D]">
              {attending
                ? 'Gratidão pela sua confirmação!'
                : 'Gratidão por nos avisar!'}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#C8BBAE]">
              {attending
                ? `Sua mensagem já foi preparada para o WhatsApp oficial da Casa (${config.whatsappDisplay}). Caso o aplicativo não tenha aberto automaticamente, toque no botão abaixo para concluir o envio.`
                : `Sua resposta foi preparada para envio no WhatsApp da Casa (${config.whatsappDisplay}). Agradecemos o carinho e desejamos um novo ciclo de luz.`}
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-[#D4AF37]/20 bg-[#0A0809]/80 p-4">
          <p className="text-xs font-medium text-[#D4AF37]">Mensagem pronta para o WhatsApp</p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#F5EFE6]/90">
            {formattedMessage}
          </pre>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F3D58D] to-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#0A0809] transition-transform hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D58D] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Enviar no WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/35 bg-[#1A080C] px-5 py-3 text-sm font-medium text-[#F5EFE6] transition-colors hover:border-[#D4AF37]/65 hover:text-[#F3D58D] whitespace-nowrap"
          >
            <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copiedMessage ? 'Mensagem copiada' : 'Copiar mensagem'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="mt-4 min-h-[44px] cursor-pointer text-xs font-medium text-[#C8BBAE] underline decoration-[#D4AF37]/40 underline-offset-4 transition-colors hover:text-[#F3D58D]"
        >
          Enviar outra confirmação
        </button>
      </div>
    );
  }

  const companionLabel =
    form.acompanhantes === 0
      ? 'Somente eu (0 acompanhantes)'
      : form.acompanhantes === 1
        ? '1 acompanhante'
        : `${form.acompanhantes} acompanhantes`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#D4AF37]/25 bg-[#140B0E] p-6 sm:p-8"
      aria-label="Formulário de confirmação de presença"
    >
      <div className="space-y-5">
        <div>
          <label htmlFor="rsvp-full-name" className="block text-sm font-medium text-[#F5EFE6]">
            Nome completo
          </label>
          <input
            id="rsvp-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={form.fullName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, fullName: e.target.value }));
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            placeholder="Ex: Maria Clara de Souza"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'rsvp-full-name-error' : undefined}
            className="mt-2 min-h-[48px] w-full rounded-xl border border-[#D4AF37]/25 bg-[#0A0809] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#C8BBAE]/45 focus:border-[#D4AF37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/30"
          />
          {errors.fullName && (
            <p
              id="rsvp-full-name-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F4A6A6]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <fieldset>
          <legend className="block text-sm font-medium text-[#F5EFE6]">
            Você vai comparecer?
          </legend>
          <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(
              [
                { value: 'sim', label: 'Sim, vou comparecer' },
                { value: 'nao', label: 'Não poderei comparecer' },
              ] as const
            ).map((option) => {
              const selected = form.vaiComparecer === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setForm((prev) => ({ ...prev, vaiComparecer: option.value }));
                    if (errors.vaiComparecer) {
                      setErrors((prev) => ({ ...prev, vaiComparecer: undefined }));
                    }
                  }}
                  className={`flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl border px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#F3D58D] ${
                    selected
                      ? 'border-[#D4AF37] bg-[#D4AF37]/18 text-[#F3D58D]'
                      : 'border-[#D4AF37]/20 bg-[#0A0809] text-[#C8BBAE] hover:border-[#D4AF37]/45 hover:text-[#F5EFE6]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          {errors.vaiComparecer && (
            <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F4A6A6]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.vaiComparecer}</span>
            </p>
          )}
        </fieldset>

        {form.vaiComparecer === 'sim' && (
          <>
            <div>
              <span id="rsvp-companions-label" className="block text-sm font-medium text-[#F5EFE6]">
                Quantidade de acompanhantes
              </span>
              <div
                role="group"
                aria-labelledby="rsvp-companions-label"
                className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-[#D4AF37]/25 bg-[#0A0809] p-1.5"
              >
                <button
                  type="button"
                  aria-label="Diminuir quantidade de acompanhantes"
                  disabled={form.acompanhantes <= 0}
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      acompanhantes: Math.max(0, prev.acompanhantes - 1),
                    }))
                  }
                  className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/25 bg-[#140B0E] text-[#F3D58D] transition-colors hover:border-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>

                <span className="text-center text-sm font-medium text-[#F5EFE6] tabular-nums">
                  {companionLabel}
                </span>

                <button
                  type="button"
                  aria-label="Aumentar quantidade de acompanhantes"
                  disabled={form.acompanhantes >= 10}
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      acompanhantes: Math.min(10, prev.acompanhantes + 1),
                    }))
                  }
                  className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/25 bg-[#140B0E] text-[#F3D58D] transition-colors hover:border-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <fieldset>
              <legend className="block text-sm font-medium text-[#F5EFE6]">
                Já consagrou Ayahuasca antes?
              </legend>
              <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(
                  [
                    { value: 'sim', label: 'Sim, já consagrei' },
                    { value: 'nao', label: 'Não, será minha primeira vez' },
                  ] as const
                ).map((option) => {
                  const selected = form.consagrouAntes === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => {
                        setForm((prev) => ({ ...prev, consagrouAntes: option.value }));
                        if (errors.consagrouAntes) {
                          setErrors((prev) => ({ ...prev, consagrouAntes: undefined }));
                        }
                      }}
                      className={`flex min-h-[48px] cursor-pointer items-center justify-center rounded-xl border px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#F3D58D] ${
                        selected
                          ? 'border-[#D4AF37] bg-[#D4AF37]/18 text-[#F3D58D]'
                          : 'border-[#D4AF37]/20 bg-[#0A0809] text-[#C8BBAE] hover:border-[#D4AF37]/45 hover:text-[#F5EFE6]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              {errors.consagrouAntes && (
                <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F4A6A6]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.consagrouAntes}</span>
                </p>
              )}
            </fieldset>
          </>
        )}

        <div>
          <label htmlFor="rsvp-notes" className="block text-sm font-medium text-[#F5EFE6]">
            Observações (opcional)
          </label>
          <textarea
            id="rsvp-notes"
            name="observacoes"
            rows={3}
            maxLength={500}
            value={form.observacoes}
            onChange={(e) => setForm((prev) => ({ ...prev, observacoes: e.target.value }))}
            placeholder="Informe nomes dos acompanhantes, uso de medicação contínua ou alguma dúvida para a Casa..."
            className="mt-2 w-full resize-none rounded-xl border border-[#D4AF37]/25 bg-[#0A0809] px-4 py-3 text-sm leading-relaxed text-[#F5EFE6] placeholder:text-[#C8BBAE]/45 focus:border-[#D4AF37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/30"
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F3D58D] to-[#D4AF37] px-6 py-3.5 text-sm font-semibold text-[#0A0809] shadow-[0_10px_28px_-8px_rgba(212,175,55,0.45)] transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D58D] whitespace-nowrap"
        >
          <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Confirmar Presença</span>
        </button>
      </div>
    </form>
  );
}
