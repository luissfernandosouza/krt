import React, { useState } from 'react';
import { Instagram, Send, Check, Loader2, AlertCircle } from 'lucide-react';
import { KRT_INFO } from '../data/krtData';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'needs_activation' | 'error';

export const ContactSection: React.FC = () => {
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '', honey: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email.trim() || !formData.name.trim() || !formData.message.trim()) return;
    if (formData.honey) return;

    setStatus('submitting');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(KRT_INFO.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
            _replyto: formData.email.trim(),
            _subject: `Nova mensagem pelo site KRT — ${formData.name.trim()}`,
            _template: 'table',
            _captcha: 'false',
          }),
        }
      );

      const data = await response.json().catch(() => null);
      const isSuccess =
        response.ok && (data?.success === true || data?.success === 'true');
      const needsActivation =
        typeof data?.message === 'string' &&
        data.message.toLowerCase().includes('activat');

      if (isSuccess) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '', honey: '' });
        setTimeout(() => setStatus('idle'), 6000);
      } else if (needsActivation) {
        setStatus('needs_activation');
        setFormData({ name: '', email: '', message: '', honey: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-zinc-950 text-white border-t border-zinc-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-400 font-semibold block">
            Fale com a KRT
          </span>
          <h2 className="font-racing font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white">
            CONTATO & <span className="text-emerald-400">REDES SOCIAIS</span>
          </h2>
          <p className="text-zinc-400 text-base max-w-xl mx-auto">
            Entre em contato direto para parcerias, patrocínios ou para acompanhar a equipe.
          </p>

          {/* Centered Instagram Button */}
          <div className="pt-2 flex justify-center">
            <a
              href="https://instagram.com/kombucaracingteam"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-zinc-900/90 hover:bg-emerald-500 hover:text-zinc-950 text-zinc-200 border border-zinc-800 hover:border-emerald-500 rounded-xl text-xs sm:text-sm font-mono transition-all duration-200 shadow-md group"
            >
              <Instagram className="w-4 h-4 text-emerald-400 group-hover:text-zinc-950 transition-colors" />
              <span>{KRT_INFO.instagram}</span>
            </a>
          </div>
        </div>

        {/* Minimal Quick Contact Form */}
        <div className="bg-zinc-900/30 border border-zinc-800/80 rounded-2xl p-8 sm:p-10">
          {status === 'success' ? (
            <div className="py-6 text-center text-emerald-400 font-mono text-sm flex items-center justify-center gap-2">
              <Check className="w-5 h-5 shrink-0" />
              <span>Mensagem enviada com sucesso! A equipe entrará em contato em breve.</span>
            </div>
          ) : status === 'needs_activation' ? (
            <div className="py-6 text-center text-emerald-400 font-mono text-sm space-y-2">
              <div className="flex items-center justify-center gap-2">
                <Check className="w-5 h-5 shrink-0" />
                <span>Formulário conectado!</span>
              </div>
              <p className="text-zinc-400 text-xs max-w-md mx-auto">
                Um e-mail de confirmação foi enviado para o responsável pela equipe. Após a ativação, todas as mensagens chegarão normalmente na caixa de entrada.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-2 text-xs underline text-emerald-400 hover:text-emerald-300"
              >
                Enviar outra mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={formData.honey}
                onChange={(e) => setFormData({ ...formData, honey: e.target.value })}
                className="hidden"
                aria-hidden="true"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  required
                  disabled={status === 'submitting'}
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors disabled:opacity-60"
                />
                <input
                  type="email"
                  name="email"
                  required
                  disabled={status === 'submitting'}
                  placeholder="Seu e-mail"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors disabled:opacity-60"
                />
              </div>
              <textarea
                name="message"
                rows={3}
                required
                disabled={status === 'submitting'}
                placeholder="Sua mensagem ou proposta de patrocínio..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none disabled:opacity-60"
              />
              {status === 'error' && (
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-red-400">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>
                    Não foi possível enviar agora. Tente novamente ou envie direto para{' '}
                    <a
                      href={`mailto:${KRT_INFO.email}`}
                      className="underline hover:text-red-300"
                    >
                      {KRT_INFO.email}
                    </a>
                    .
                  </span>
                </div>
              )}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-racing font-bold text-sm uppercase tracking-wider rounded transition-colors inline-flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Enviar Mensagem</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
