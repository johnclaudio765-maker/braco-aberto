import serverless from 'serverless-http';
import app from '../servidor/app.js';

/* Função do Netlify: embrulha o mesmo app Express que roda em `npm start`.
   A pasta é configurada em netlify.toml (functions = "JavaScript/functions"). */

const FUNCTION_PREFIX = '/.netlify/functions/api';

// O caminho pode chegar como /api/health (redirecionamento com splat) ou como
// /.netlify/functions/api/health (quando o prefixo é mantido). O Express
// conhece só /api/... e /admin, então normalizamos antes de entregar.
function normalize(event) {
  const path = event.path || '/';
  if (!path.startsWith(FUNCTION_PREFIX)) return event;

  const rest = path.slice(FUNCTION_PREFIX.length) || '/';
  const rebuilt = rest === '/admin' || rest.startsWith('/admin/') ? rest : `/api${rest}`;
  return { ...event, path: rebuilt };
}

const serverlessHandler = serverless(app);

export async function handler(event, context) {
  // Sem estado entre chamadas: cada invocação só responde e sai.
  return serverlessHandler(normalize(event), context);
}
