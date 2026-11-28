import { CANONICAL_ORIGIN } from '../config/seo';
import type { ChallengePayload, Difficulty, GameMode, LangCode, RoundLength } from '../types/game';

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(b64: string): string | null {
  try {
    const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

const VALID_MODES: GameMode[] = ['mixed', 'mental', 'logic', 'puzzle'];
const VALID_DIFFICULTIES: Difficulty[] = ['standard', 'challenge'];
const VALID_LENGTHS: RoundLength[] = [6, 8, 10];

export function encodeChallengePayload(payload: ChallengePayload): string {
  const compact: Record<string, string | number> = {
    v: 1,
    s: Math.abs(Math.floor(payload.s)) || 100001,
    m: payload.m,
    d: payload.d,
    l: payload.l,
  };
  if (typeof payload.p === 'number' && Number.isFinite(payload.p)) compact.p = Math.max(0, Math.round(payload.p));
  if (typeof payload.c === 'number' && Number.isFinite(payload.c)) compact.c = Math.max(0, Math.round(payload.c));
  if (typeof payload.t === 'number' && Number.isFinite(payload.t)) compact.t = Math.max(1, Math.round(payload.t));
  if (typeof payload.sec === 'number' && Number.isFinite(payload.sec)) compact.sec = Math.max(1, Math.round(payload.sec));
  if (typeof payload.st === 'number' && Number.isFinite(payload.st)) compact.st = Math.max(0, Math.round(payload.st));
  if (payload.n && payload.n.trim()) compact.n = payload.n.trim().slice(0, 24);
  return toBase64Url(JSON.stringify(compact));
}

export function decodeChallengePayload(token: string | null | undefined): ChallengePayload | null {
  if (!token) return null;
  const json = fromBase64Url(token.trim());
  if (!json) return null;
  try {
    const parsed = JSON.parse(json) as Partial<ChallengePayload>;
    if (parsed.v !== 1) return null;
    if (typeof parsed.s !== 'number' || !Number.isFinite(parsed.s)) return null;
    if (!parsed.m || !VALID_MODES.includes(parsed.m)) return null;
    if (!parsed.d || !VALID_DIFFICULTIES.includes(parsed.d)) return null;
    if (!parsed.l || !VALID_LENGTHS.includes(parsed.l as RoundLength)) return null;

    return {
      v: 1,
      s: Math.abs(Math.floor(parsed.s)),
      m: parsed.m,
      d: parsed.d,
      l: parsed.l as RoundLength,
      p: typeof parsed.p === 'number' ? Math.max(0, Math.round(parsed.p)) : undefined,
      c: typeof parsed.c === 'number' ? Math.max(0, Math.round(parsed.c)) : undefined,
      t: typeof parsed.t === 'number' ? Math.max(1, Math.round(parsed.t)) : undefined,
      sec: typeof parsed.sec === 'number' ? Math.max(1, Math.round(parsed.sec)) : undefined,
      st: typeof parsed.st === 'number' ? Math.max(0, Math.round(parsed.st)) : undefined,
      n: typeof parsed.n === 'string' && parsed.n.trim() ? parsed.n.trim().slice(0, 24) : undefined,
    };
  } catch {
    return null;
  }
}

export function getChallengeFromUrl(): ChallengePayload | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  return decodeChallengePayload(params.get('c'));
}

export function buildChallengeShareUrl(payload: ChallengePayload, lang: LangCode): string {
  const token = encodeChallengePayload(payload);
  const url = new URL(CANONICAL_ORIGIN + '/');
  if (lang !== 'en') {
    url.searchParams.set('lang', lang);
  }
  url.searchParams.set('c', token);
  return url.toString();
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
