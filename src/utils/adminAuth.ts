import type { CmsContent } from '@/types/cms';

const PASSWORD_HASH_KEY = 'silk-road-admin-pass-hash-v1';
const SESSION_KEY = 'silk-road-admin-session-v1';
const GITHUB_CFG_KEY = 'silk-road-admin-gh-cfg-v1';

// Default password: "silkroad2026" (owners can change it immediately inside Admin -> Publish & Security)
const DEFAULT_PASSWORD = 'silkroad2026';

export const BUILTIN_IMAGES: { label: string; path: string }[] = [
  { label: 'Hero 1 — Fotoausstellung', path: '/images/hero/silk-road-01.jpg' },
  { label: 'Hero 2 — Traditionelle Tracht', path: '/images/hero/silk-road-02.jpg' },
  { label: 'Hero 3 — Empfang & Networking', path: '/images/hero/silk-road-03.jpg' },
  { label: 'Galerie & Musik (Über uns)', path: '/images/about-platform.jpg' },
  { label: 'Seidenstraße Architektur', path: '/images/silk-road-hero.png' },
  { label: 'Netzwerk & Gemeinschaft', path: '/images/network-community.jpg' },
  { label: 'Kirgisische Berglandschaft', path: '/images/kyrgyz-landscape.png' },
  { label: 'Internationale Frauenförderung', path: '/images/events-women-initiative.jpg' },
  { label: 'Kirgisischer Kulturabend Berlin', path: '/images/events-kulturabend-berlin.jpg' },
];

export async function sha256Hex(value: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(value);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return `fallback-${hash}`;
}

export async function verifyAdminPassword(candidate: string): Promise<boolean> {
  try {
    const storedHash = localStorage.getItem(PASSWORD_HASH_KEY);
    const candidateHash = await sha256Hex(candidate);
    if (storedHash) {
      return candidateHash === storedHash;
    }
    const defaultHash = await sha256Hex(DEFAULT_PASSWORD);
    return candidateHash === defaultHash;
  } catch {
    return candidate === DEFAULT_PASSWORD;
  }
}

export async function setAdminPassword(newPassword: string): Promise<void> {
  const hash = await sha256Hex(newPassword);
  localStorage.setItem(PASSWORD_HASH_KEY, hash);
}

export function isAdminAuthenticated(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(authenticated: boolean): void {
  try {
    if (authenticated) {
      sessionStorage.setItem(SESSION_KEY, '1');
    } else {
      sessionStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function resizeImageToDataUrl(file: File, maxWidth = 1400, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Datei konnte nicht gelesen werden.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Ungültiges Bildformat.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas nicht verfügbar.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export interface GitHubPublishConfig {
  owner: string;
  repo: string;
  branch: string;
  path: string;
}

export const DEFAULT_GITHUB_CONFIG: GitHubPublishConfig = {
  owner: 'NargizaRA',
  repo: 'silk_road',
  branch: 'main',
  path: 'public/site-content.json',
};

export function loadGitHubConfig(): GitHubPublishConfig {
  try {
    const raw = localStorage.getItem(GITHUB_CFG_KEY);
    if (!raw) return DEFAULT_GITHUB_CONFIG;
    return { ...DEFAULT_GITHUB_CONFIG, ...(JSON.parse(raw) as Partial<GitHubPublishConfig>) };
  } catch {
    return DEFAULT_GITHUB_CONFIG;
  }
}

export function saveGitHubConfig(cfg: GitHubPublishConfig): void {
  try {
    localStorage.setItem(GITHUB_CFG_KEY, JSON.stringify(cfg));
  } catch {
    // Ignore
  }
}

function encodeBase64Utf8(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export async function publishContentToGitHub(options: {
  config: GitHubPublishConfig;
  token: string;
  content: CmsContent;
  commitMessage?: string;
}): Promise<{ commitUrl?: string }> {
  const { config, token, content } = options;
  const endpoint = `https://api.github.com/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(config.repo)}/contents/${config.path}`;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token.trim()}`,
    'Content-Type': 'application/json',
  };

  let existingSha: string | undefined;
  const getRes = await fetch(`${endpoint}?ref=${encodeURIComponent(config.branch)}`, { headers });
  if (getRes.ok) {
    const existing = (await getRes.json()) as { sha?: string };
    existingSha = existing.sha;
  } else if (getRes.status !== 404) {
    const errText = await getRes.text();
    throw new Error(`GitHub Fehler (${getRes.status}): ${errText.slice(0, 180)}`);
  }

  const jsonBody = JSON.stringify(content, null, 2);
  const putRes = await fetch(endpoint, {
    method: 'PUT',
    headers,
    body: JSON.stringify({
      message: options.commitMessage || 'Update website content via Admin Panel',
      content: encodeBase64Utf8(jsonBody),
      branch: config.branch,
      ...(existingSha ? { sha: existingSha } : {}),
    }),
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    throw new Error(`Veröffentlichung fehlgeschlagen (${putRes.status}): ${errText.slice(0, 200)}`);
  }

  const result = (await putRes.json()) as { commit?: { html_url?: string } };
  return { commitUrl: result.commit?.html_url };
}
