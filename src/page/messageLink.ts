/**
 * Formulário de contato. Sem endpoint configurado, a mensagem abre no app de e-mail do visitante
 * (nada é enviado para fora do site). Com `VITE_CONTACT_FORM_ENDPOINT`, a mensagem vai por POST
 * para esse endereço (por exemplo, um serviço de formulários que você já use).
 */
export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export const EMPTY_MESSAGE: ContactMessage = { name: '', email: '', message: '' };

export const FORM_ENDPOINT: string = import.meta.env.VITE_CONTACT_FORM_ENDPOINT ?? '';

/** Link mailto com assunto e corpo já preenchidos. */
export function buildMailto(msg: ContactMessage, to: string): string {
  const subject = `Portfolio message from ${msg.name}`;
  const body = `${msg.message}\n\n— ${msg.name} (${msg.email})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
