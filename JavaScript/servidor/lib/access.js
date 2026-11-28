/* Módulos liberados sem seguir a ordem das provas.

   A lista padrão tem só o e-mail do dono do curso — ele abre qualquer módulo
   direto, sem precisar aprovar os anteriores. Para liberar outra conta sem
   mexer no código, basta definir FULL_ACCESS_EMAILS no servidor com os e-mails
   separados por vírgula (ela substitui a lista padrão). */

export const DEFAULT_FULL_ACCESS_EMAILS = ['johnclaudio765@gmail.com'];

function fullAccessEmails() {
  const raw = String(process.env.FULL_ACCESS_EMAILS ?? '').trim();
  const source = raw ? raw.split(',') : DEFAULT_FULL_ACCESS_EMAILS;
  return source.map((email) => email.trim().toLowerCase()).filter(Boolean);
}

export function hasFullAccess(email) {
  const target = String(email ?? '').trim().toLowerCase();
  return Boolean(target) && fullAccessEmails().includes(target);
}
