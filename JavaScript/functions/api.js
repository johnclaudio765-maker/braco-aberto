import serverless from 'serverless-http';
import app from '../servidor/app.js';

/* Função do Netlify: embrulha o mesmo app Express que roda em `npm start`.
   A pasta é configurada em netlify.toml (functions = "JavaScript/functions"). */

const FUNCTION_PREFIX = '/.netlify/functions/api';

// O caminho pode chegar como /api/health (redirecionamento com splat) ou como
// /.netlify/functions/api/health (quando o prefixo é mantido). O Express
// conhece só /api/... e /admin, então normalizamos antes de entregar.
//
// O Content-Length também é refeito a partir do corpo: a Netlify entrega o body
// como string, e o tamanho em bytes de um texto com acento ("Violão") não é o
// tamanho em caracteres. Com o header original o Express aborta toda requisição
// com acento: "request size did not match content length" (era o 500 no cadastro).
function normalize(event) {
  const headers = {};
  for (const [key, value] of Object.entries(event.headers ?? {})) {
    if (key.toLowerCase() !== 'content-length') headers[key] = value;
  }

  let body = event.body;
  if (typeof body === 'string' && body) {
    if (event.isBase64Encoded) {
      const decoded = Buffer.from(body, 'base64');
      headers['content-length'] = String(decoded.length);
      body = decoded.toString('utf8');
    } else {
      headers['content-length'] = String(Buffer.byteLength(body, 'utf8'));
    }
  }

  const next = { ...event, headers, body, isBase64Encoded: false };

  const path = event.path || '/';
  if (!path.startsWith(FUNCTION_PREFIX)) return next;

  const rest = path.slice(FUNCTION_PREFIX.length) || '/';
  const rebuilt = rest === '/admin' || rest.startsWith('/admin/') ? rest : `/api${rest}`;
  return { ...next, path: rebuilt };
}

const serverlessHandler = serverless(app);

export async function handler(event, context) {
  // Sem estado entre chamadas: cada invocação só responde e sai.
  return serverlessHandler(normalize(event), context);
}
