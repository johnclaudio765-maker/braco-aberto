/* Módulos liberados sem seguir a ordem das provas.

   A lista vive só na variável de ambiente FULL_ACCESS_EMAILS (e-mails separados
   por vírgula). Sem a variável, ninguém tem acesso total. */

function fullAccessEmails() {
  const raw = String(process.env.FULL_ACCESS_EMAILS ?? '').trim();
  if (!raw) return [];
  return raw
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function hasFullAccess(email) {
  const target = String(email ?? '').trim().toLowerCase();
  return Boolean(target) && fullAccessEmails().includes(target);
}
