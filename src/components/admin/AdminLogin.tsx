import { useState, type FormEvent } from 'react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { inputFieldClass, primaryButtonClass } from '@/components/ui/styles';
import { setAdminAuthenticated, verifyAdminPassword } from '@/utils/adminAuth';

interface AdminLoginProps {
  onSuccess: () => void;
  onExit: () => void;
}

export function AdminLogin({ onSuccess, onExit }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setChecking(true);
    setError('');
    const ok = await verifyAdminPassword(password);
    setChecking(false);

    if (ok) {
      setAdminAuthenticated(true);
      onSuccess();
    } else {
      setError('Falsches Passwort. Bitte erneut versuchen.');
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF6EC] px-6 py-12 text-[#263D62]">
      <div className="w-full max-w-md border border-[#c2c3aa] bg-[#eeeedd] p-8 md:p-10">
        <div className="mb-8 flex justify-center">
          <BrandLogo variant="header" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#65734B]">
          Redaktion &amp; Verwaltung
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium">Admin-Bereich</h1>
        <p className="mt-3 text-sm leading-6 text-[#263D62]/80">
          Melden Sie sich an, um Texte, Veranstaltungen, Programme, Bankdaten und Social-Media-Links
          zu bearbeiten.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <label className="block text-sm font-medium">
            Admin-Passwort
            <input
              type="password"
              required
              autoFocus
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Passwort eingeben"
              className={inputFieldClass}
            />
          </label>

          {error && (
            <p role="alert" className="text-xs font-semibold text-red-700">
              {error}
            </p>
          )}

          <button type="submit" disabled={checking} className={`${primaryButtonClass} w-full`}>
            {checking ? 'Prüfe…' : 'Anmelden'}
          </button>
        </form>

        <div className="mt-6 border-t border-[#c2c3aa] pt-5 text-center">
          <button
            type="button"
            onClick={onExit}
            className="text-xs font-medium text-[#65734B] underline underline-offset-4 hover:text-[#263D62]"
          >
            ← Zurück zur Website
          </button>
        </div>
      </div>
    </div>
  );
}
