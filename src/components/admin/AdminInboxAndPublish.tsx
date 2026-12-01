import { useState, type FormEvent } from 'react';
import { useCms } from '@/context/CmsContext';
import type { CmsContent, StoredInquiry } from '@/types/cms';
import { inputFieldClass, primaryButtonClass } from '@/components/ui/styles';
import {
  loadGitHubConfig,
  publishContentToGitHub,
  saveGitHubConfig,
  setAdminPassword,
  type GitHubPublishConfig,
} from '@/utils/adminAuth';
import {
  clearStoredInquiries,
  deleteStoredInquiry,
  loadStoredInquiries,
} from '@/utils/inquiries';

interface AdminInboxProps {
  onCountChange?: (count: number) => void;
}

export function AdminInbox({ onCountChange }: AdminInboxProps) {
  const [inquiries, setInquiries] = useState<StoredInquiry[]>(() => loadStoredInquiries());

  function handleDelete(id: string) {
    const next = deleteStoredInquiry(id);
    setInquiries(next);
    onCountChange?.(next.length);
  }

  function handleClearAll() {
    clearStoredInquiries();
    setInquiries([]);
    onCountChange?.(0);
  }

  function exportCsv() {
    const headers = [
      'Datum',
      'Typ',
      'Name',
      'Email',
      'Organisation',
      'Thema',
      'Mitgliedschaft',
      'Spendenbetrag EUR',
      'Verwendungszweck',
      'Adresse',
      'Nachricht',
    ];
    const rows = inquiries.map((q) => [
      new Date(q.createdAt).toLocaleString('de-DE'),
      q.mode,
      q.name,
      q.email,
      q.organization ?? '',
      q.topic ?? '',
      q.membershipType ?? '',
      q.donationAmountEur ?? '',
      q.donationReference ?? '',
      [q.street, q.postalCode, q.city].filter(Boolean).join(', '),
      q.message ?? '',
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(';'))
      .join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `silk-road-anfragen-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#c2c3aa] pb-4">
        <div>
          <h2 className="font-serif text-3xl">Eingegangene Anfragen ({inquiries.length})</h2>
          <p className="mt-1 text-xs text-[#263D62]/75">
            Alle über das Kontakt-, Mitgliedschafts- und Spendenquittungs-Formular in diesem
            Browser erfassten Einträge.
          </p>
        </div>
        {inquiries.length > 0 && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={exportCsv}
              className="border border-[#65734B] bg-[#FAF6EC] px-4 py-2 text-xs font-semibold text-[#65734B] hover:bg-[#65734B] hover:text-white"
            >
              Als CSV exportieren
            </button>
            <button
              type="button"
              onClick={handleClearAll}
              className="border border-red-300 bg-[#FAF6EC] px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-700 hover:text-white"
            >
              Alle löschen
            </button>
          </div>
        )}
      </div>

      {inquiries.length === 0 ? (
        <div className="border border-[#c2c3aa] bg-[#eeeedd] p-8 text-center text-sm text-[#263D62]/75">
          Noch keine Anfragen gespeichert. Sobald ein Formular auf der Kontaktseite abgesendet wird,
          erscheint der Eintrag hier.
        </div>
      ) : (
        <div className="space-y-4">
          {inquiries.map((item) => (
            <article key={item.id} className="border border-[#c2c3aa] bg-[#eeeedd] p-5 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#c2c3aa]/70 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white ${
                      item.mode === 'donate'
                        ? 'bg-[#263D62]'
                        : item.mode === 'member'
                          ? 'bg-[#65734B]'
                          : 'bg-[#65734B]/80'
                    }`}
                  >
                    {item.mode === 'donate'
                      ? 'Spendenquittung'
                      : item.mode === 'member'
                        ? 'Mitgliedschaft'
                        : 'Nachricht'}
                  </span>
                  <span className="font-semibold">{item.name}</span>
                  <a
                    href={`mailto:${item.email}`}
                    className="text-xs text-[#65734B] underline underline-offset-2"
                  >
                    {item.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#263D62]/65">
                    {new Date(item.createdAt).toLocaleString('de-DE')}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="text-xs text-red-700 hover:underline"
                  >
                    Entfernen
                  </button>
                </div>
              </div>

              <div className="mt-3 grid gap-2 text-xs leading-6 sm:grid-cols-2">
                {item.topic && (
                  <p>
                    <strong>Thema:</strong> {item.topic}
                  </p>
                )}
                {item.organization && (
                  <p>
                    <strong>Organisation:</strong> {item.organization}
                  </p>
                )}
                {item.membershipType && (
                  <p>
                    <strong>Mitgliedschaft:</strong> {item.membershipType}
                  </p>
                )}
                {item.donationAmountEur && (
                  <p>
                    <strong>Spendenbetrag:</strong> {item.donationAmountEur} €
                  </p>
                )}
                {item.donationReference && (
                  <p>
                    <strong>Verwendungszweck:</strong>{' '}
                    <code className="bg-[#FAF6EC] px-1.5 py-0.5 font-mono">
                      {item.donationReference}
                    </code>
                  </p>
                )}
                {(item.street || item.postalCode || item.city) && (
                  <p>
                    <strong>Postanschrift:</strong>{' '}
                    {[item.street, `${item.postalCode ?? ''} ${item.city ?? ''}`.trim()]
                      .filter(Boolean)
                      .join(', ')}
                  </p>
                )}
              </div>

              {item.message && (
                <p className="mt-3 border-t border-[#c2c3aa]/60 pt-3 text-xs leading-6">
                  {item.message}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function AdminPublishAndSecurity() {
  const { content, hasLocalChanges, importCmsContent, resetToDefaults, markPublished } = useCms();
  const [ghConfig, setGhConfig] = useState<GitHubPublishConfig>(() => loadGitHubConfig());
  const [ghToken, setGhToken] = useState('');
  const [publishStatus, setPublishStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    message: string;
    url?: string;
  }>({ type: 'idle', message: '' });
  const [importStatus, setImportStatus] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState('');

  function handleDownloadJson() {
    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: 'application/json;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'site-content.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  async function handleUploadJson(file: File | undefined) {
    if (!file) return;
    setImportStatus('');
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<CmsContent>;
      importCmsContent(parsed);
      setImportStatus('site-content.json erfolgreich geladen und übernommen.');
    } catch {
      setImportStatus('Fehler: Ungültige JSON-Datei.');
    }
  }

  async function handleGitHubPublish(event: FormEvent) {
    event.preventDefault();
    if (!ghToken.trim()) return;
    saveGitHubConfig(ghConfig);
    setPublishStatus({ type: 'loading', message: 'Veröffentliche in GitHub…' });
    try {
      const res = await publishContentToGitHub({
        config: ghConfig,
        token: ghToken,
        content,
      });
      markPublished();
      setPublishStatus({
        type: 'success',
        message: 'Erfolgreich in GitHub veröffentlicht! Änderungen gehen in Kürze live.',
        url: res.commitUrl,
      });
    } catch (err) {
      setPublishStatus({
        type: 'error',
        message: err instanceof Error ? err.message : 'Veröffentlichung fehlgeschlagen.',
      });
    }
  }

  async function handleChangePassword(event: FormEvent) {
    event.preventDefault();
    if (newPassword.length < 6) {
      setPasswordStatus('Bitte mindestens 6 Zeichen wählen.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus('Passwörter stimmen nicht überein.');
      return;
    }
    await setAdminPassword(newPassword);
    setNewPassword('');
    setConfirmPassword('');
    setPasswordStatus('Neues Admin-Passwort wurde gespeichert.');
  }

  return (
    <div className="space-y-8">
      <div className="border-b border-[#c2c3aa] pb-4">
        <h2 className="font-serif text-3xl">Veröffentlichen, Backup &amp; Sicherheit</h2>
        <p className="mt-1 text-xs text-[#263D62]/75">
          {hasLocalChanges
            ? 'Sie haben lokale Änderungen, die sofort in Ihrer Vorschau sichtbar sind. Veröffentlichen Sie diese für alle Besucher über GitHub oder exportieren Sie site-content.json.'
            : 'Aktuell sind alle Inhalte synchron.'}
        </p>
      </div>

      {/* Direct GitHub Publish */}
      <form
        onSubmit={handleGitHubPublish}
        className="space-y-4 border border-[#c2c3aa] bg-[#eeeedd] p-5"
      >
        <h3 className="font-serif text-2xl">Direkt in GitHub veröffentlichen</h3>
        <p className="text-xs leading-6 text-[#263D62]/80">
          Schreibt alle Änderungen direkt in <code>public/site-content.json</code> im
          GitHub-Repository. Falls die Website über Vercel, Netlify oder GitHub Pages verbunden
          ist, wird sie automatisch neu veröffentlicht.
        </p>

        <div className="grid gap-4 md:grid-cols-3">
          <label className="block text-xs font-semibold">
            GitHub Owner
            <input
              type="text"
              required
              value={ghConfig.owner}
              onChange={(e) => setGhConfig({ ...ghConfig, owner: e.target.value })}
              className={inputFieldClass}
            />
          </label>
          <label className="block text-xs font-semibold">
            Repository
            <input
              type="text"
              required
              value={ghConfig.repo}
              onChange={(e) => setGhConfig({ ...ghConfig, repo: e.target.value })}
              className={inputFieldClass}
            />
          </label>
          <label className="block text-xs font-semibold">
            Branch
            <input
              type="text"
              required
              value={ghConfig.branch}
              onChange={(e) => setGhConfig({ ...ghConfig, branch: e.target.value })}
              className={inputFieldClass}
            />
          </label>
        </div>

        <label className="block text-xs font-semibold">
          GitHub Personal Access Token (Fine-grained, Contents: Read &amp; Write)
          <input
            type="password"
            required
            value={ghToken}
            onChange={(e) => setGhToken(e.target.value)}
            placeholder="github_pat_..."
            className={`${inputFieldClass} font-mono`}
          />
        </label>

        {publishStatus.type !== 'idle' && (
          <p
            className={`text-xs font-semibold ${
              publishStatus.type === 'error'
                ? 'text-red-700'
                : publishStatus.type === 'success'
                  ? 'text-[#65734B]'
                  : 'text-[#263D62]'
            }`}
          >
            {publishStatus.message}{' '}
            {publishStatus.url && (
              <a
                href={publishStatus.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Commit ansehen ↗
              </a>
            )}
          </p>
        )}

        <button
          type="submit"
          disabled={publishStatus.type === 'loading'}
          className={primaryButtonClass}
        >
          {publishStatus.type === 'loading' ? 'Veröffentliche…' : 'Jetzt live veröffentlichen ↗'}
        </button>
      </form>

      {/* JSON Export / Import */}
      <div className="space-y-4 border border-[#c2c3aa] bg-[#eeeedd] p-5">
        <h3 className="font-serif text-2xl">Backup &amp; Manueller Export (site-content.json)</h3>
        <p className="text-xs leading-6 text-[#263D62]/80">
          Laden Sie alle Inhalte als JSON-Datei herunter (zur Sicherung oder zum manuellen Ablegen
          unter <code>public/site-content.json</code>) oder stellen Sie ein Backup wieder her.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDownloadJson}
            className="min-h-11 bg-[#263D62] px-5 text-xs font-semibold text-white transition hover:bg-[#65734B]"
          >
            site-content.json herunterladen
          </button>

          <label className="inline-flex min-h-11 cursor-pointer items-center border border-[#263D62] bg-[#FAF6EC] px-5 text-xs font-semibold text-[#263D62] transition hover:bg-[#263D62] hover:text-white">
            Backup-JSON importieren
            <input
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(e) => handleUploadJson(e.target.files?.[0])}
            />
          </label>

          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  'Alle lokalen Änderungen verwerfen und auf die Standardinhalte zurücksetzen?',
                )
              ) {
                resetToDefaults();
              }
            }}
            className="min-h-11 border border-red-300 bg-[#FAF6EC] px-5 text-xs font-semibold text-red-700 hover:bg-red-700 hover:text-white"
          >
            Auf Standard zurücksetzen
          </button>
        </div>

        {importStatus && <p className="text-xs font-semibold text-[#65734B]">{importStatus}</p>}
      </div>

      {/* Password Settings */}
      <form
        onSubmit={handleChangePassword}
        className="space-y-4 border border-[#c2c3aa] bg-[#eeeedd] p-5"
      >
        <h3 className="font-serif text-2xl">Admin-Passwort ändern</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-xs font-semibold">
            Neues Passwort (min. 6 Zeichen)
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className={inputFieldClass}
            />
          </label>
          <label className="block text-xs font-semibold">
            Passwort bestätigen
            <input
              type="password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={inputFieldClass}
            />
          </label>
        </div>

        {passwordStatus && <p className="text-xs font-semibold text-[#65734B]">{passwordStatus}</p>}

        <button
          type="submit"
          className="min-h-11 bg-[#65734B] px-5 text-xs font-semibold text-white transition hover:bg-[#263D62]"
        >
          Passwort speichern
        </button>
      </form>
    </div>
  );
}
