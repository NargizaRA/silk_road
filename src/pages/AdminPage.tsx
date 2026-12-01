import { useState } from 'react';
import { useCms } from '@/context/CmsContext';
import { SUPPORTED_LANGUAGES } from '@/i18n/LanguageContext';
import type { Language } from '@/types/navigation';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { AdminLogin } from '@/components/admin/AdminLogin';
import { AdminPagesEditor } from '@/components/admin/AdminPagesEditor';
import { AdminEventsEditor } from '@/components/admin/AdminEventsEditor';
import { AdminProgramsEditor } from '@/components/admin/AdminProgramsEditor';
import { AdminSettingsEditor } from '@/components/admin/AdminSettingsEditor';
import { AdminInbox, AdminPublishAndSecurity } from '@/components/admin/AdminInboxAndPublish';
import { isAdminAuthenticated, setAdminAuthenticated } from '@/utils/adminAuth';
import { loadStoredInquiries } from '@/utils/inquiries';

interface AdminPageProps {
  onExit: () => void;
}

type AdminTab = 'pages' | 'events' | 'programs' | 'network' | 'settings' | 'inbox' | 'publish';

export default function AdminPage({ onExit }: AdminPageProps) {
  const { hasLocalChanges } = useCms();
  const [authenticated, setAuthenticated] = useState<boolean>(() => isAdminAuthenticated());
  const [activeTab, setActiveTab] = useState<AdminTab>('events');
  const [editLang, setEditLang] = useState<Language>('de');
  const [inboxCount, setInboxCount] = useState<number>(() => loadStoredInquiries().length);

  if (!authenticated) {
    return <AdminLogin onSuccess={() => setAuthenticated(true)} onExit={onExit} />;
  }

  const tabs: { id: AdminTab; label: string; badge?: number }[] = [
    { id: 'pages', label: 'Startseite & Über uns' },
    { id: 'events', label: 'Veranstaltungen' },
    { id: 'programs', label: 'Programme' },
    { id: 'network', label: 'Netzwerk' },
    { id: 'settings', label: 'Bank, Socials & Rechtliches' },
    { id: 'inbox', label: 'Anfragen', badge: inboxCount },
    { id: 'publish', label: 'Veröffentlichen & Passwort' },
  ];

  const showLangSwitcher = activeTab !== 'inbox' && activeTab !== 'publish';

  function handleLogout() {
    setAdminAuthenticated(false);
    setAuthenticated(false);
  }

  return (
    <div className="min-h-screen bg-[#FAF6EC] font-sans text-[#263D62]">
      <header className="sticky top-0 z-20 border-b border-[#c2c3aa] bg-[#FAF6EC]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-3 lg:px-10">
          <div className="flex items-center gap-4">
            <button type="button" onClick={onExit} aria-label="Zur Website">
              <BrandLogo variant="header" />
            </button>
            <span className="rounded-sm bg-[#263D62] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-white">
              Admin
            </span>
            {hasLocalChanges && (
              <span className="hidden rounded-sm border border-[#65734B] bg-[#eeeedd] px-2.5 py-1 text-[11px] font-medium text-[#65734B] md:inline-block">
                Lokale Änderungen gespeichert
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {showLangSwitcher && (
              <div
                role="group"
                aria-label="Bearbeitungssprache wählen"
                className="flex items-center rounded-full border border-[#c2c3aa] bg-[#FAF6EC] p-0.5"
              >
                {SUPPORTED_LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setEditLang(item.code)}
                    aria-pressed={editLang === item.code}
                    className={`min-h-8 min-w-9 rounded-full px-2.5 text-xs font-semibold transition ${
                      editLang === item.code
                        ? 'bg-[#65734B] text-white'
                        : 'text-[#263D62]/80 hover:text-[#65734B]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={onExit}
              className="min-h-10 rounded-sm border border-[#263D62] px-4 text-xs font-semibold text-[#263D62] transition hover:bg-[#263D62] hover:text-white"
            >
              Website ansehen ↗
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="min-h-10 rounded-sm border border-[#c2c3aa] px-3.5 text-xs font-medium text-[#263D62]/80 transition hover:border-red-400 hover:text-red-700"
            >
              Abmelden
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-8 lg:grid-cols-[260px_1fr] lg:px-10">
        <aside className="space-y-1.5">
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex min-h-12 w-full items-center justify-between rounded-sm px-4 text-left text-sm font-medium transition ${
                  isSelected
                    ? 'bg-[#263D62] text-white'
                    : 'border border-transparent text-[#263D62] hover:border-[#c2c3aa] hover:bg-[#eeeedd]'
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isSelected ? 'bg-[#65734B] text-white' : 'bg-[#65734B] text-white'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        <main className="min-w-0 pb-16">
          {activeTab === 'pages' && <AdminPagesEditor editLang={editLang} section="home-about" />}
          {activeTab === 'events' && <AdminEventsEditor editLang={editLang} />}
          {activeTab === 'programs' && <AdminProgramsEditor editLang={editLang} />}
          {activeTab === 'network' && <AdminPagesEditor editLang={editLang} section="network" />}
          {activeTab === 'settings' && <AdminSettingsEditor editLang={editLang} />}
          {activeTab === 'inbox' && <AdminInbox onCountChange={setInboxCount} />}
          {activeTab === 'publish' && <AdminPublishAndSecurity />}
        </main>
      </div>
    </div>
  );
}
