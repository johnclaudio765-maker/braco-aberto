import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '..', '..', '..', 'data');
const secretFile = path.join(dataDir, 'session.key');

function loadSecret() {
  fs.mkdirSync(dataDir, { recursive: true });
  try {
    const value = fs.readFileSync(secretFile, 'utf8').trim();
    if (value.length >= 32) return value;
  } catch {
    /* primeira execução */
  }
  const fresh = crypto.randomBytes(48).toString('hex');
  fs.writeFileSync(secretFile, fresh, 'utf8');
  return fresh;
}

const SECRET = loadSecret();
const COOKIE_NAME = 'braco_sessao';
const SESSION_DAYS = 30;

/* ------------------------------------------------------------------ */
/* Senhas: scrypt com sal aleatório                                    */
/* ------------------------------------------------------------------ */

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password, stored) {
  const [scheme, salt, digest] = String(stored ?? '').split(':');
  if (scheme !== 'scrypt' || !salt || !digest) return false;
  const derived = crypto.scryptSync(String(password), salt, 64);
  const expected = Buffer.from(digest, 'hex');
  return derived.length === expected.length && crypto.timingSafeEqual(derived, expected);
}

/* ------------------------------------------------------------------ */
/* Sessão em cookie assinado (HMAC-SHA256)                             */
/* ------------------------------------------------------------------ */

function sign(payload) {
  return crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
}

export function createSessionCookie(userId) {
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const payload = `${userId}.${expires}`;
  const token = `${payload}.${sign(payload)}`;
  const maxAge = Math.floor((expires - Date.now()) / 1000);
  return `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`;
}

export function clearSessionCookie() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

function parseCookies(header = '') {
  const jar = {};
  for (const part of String(header).split(';')) {
    const index = part.indexOf('=');
    if (index === -1) continue;
    jar[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
  }
  return jar;
}

export function sessionUserId(req) {
  const token = parseCookies(req.headers.cookie)[COOKIE_NAME];
  if (!token) return null;
  const pieces = token.split('.');
  if (pieces.length !== 3) return null;
  const [id, expires, signature] = pieces;
  const payload = `${id}.${expires}`;
  const expected = sign(payload);
  if (signature.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  if (Number(expires) < Date.now()) return null;
  const userId = Number(id);
  return Number.isInteger(userId) && userId > 0 ? userId : null;
}

/* ------------------------------------------------------------------ */
/* Sessão de administrador (senha + cookie assinado)                   */
/* ------------------------------------------------------------------ */

// Senha temporária usada enquanto ADMIN_PASSWORD não estiver definida.
// Trocar é só reiniciar o servidor com a variável de ambiente.
export const DEFAULT_ADMIN_PASSWORD = 'braco-admin-2026';

const ADMIN_COOKIE = 'braco_admin';
const ADMIN_HOURS = 8;

function digest(value) {
  return crypto.createHash('sha256').update(String(value)).digest();
}

// Compara em tempo constante: o hash iguala os tamanhos antes do timingSafeEqual.
export function adminPasswordMatches(candidate) {
  const expected = process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;
  return crypto.timingSafeEqual(digest(candidate), digest(expected));
}

export function createAdminCookie() {
  const expires = Date.now() + ADMIN_HOURS * 60 * 60 * 1000;
  const payload = `admin.${expires}`;
  return `${ADMIN_COOKIE}=${payload}.${sign(payload)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${ADMIN_HOURS * 3600}`;
}

export function clearAdminCookie() {
  return `${ADMIN_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`;
}

// O cookie do painel é independente do login do aluno: quem tem a senha entra,
// mesmo sem conta no site.
export function hasAdminSession(req) {
  const token = parseCookies(req.headers.cookie)[ADMIN_COOKIE];
  if (!token) return false;
  const pieces = token.split('.');
  if (pieces.length !== 3) return false;
  const [marker, expires, signature] = pieces;
  if (marker !== 'admin') return false;
  const expected = sign(`admin.${expires}`);
  if (signature.length !== expected.length) return false;
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return false;
  return Number(expires) > Date.now();
}
