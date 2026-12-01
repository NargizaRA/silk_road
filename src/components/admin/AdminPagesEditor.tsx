import { useCms } from '@/context/CmsContext';
import type { SiteDictionary } from '@/i18n/types';
import type { Language, TextCardItem } from '@/types/navigation';
import { inputFieldClass } from '@/components/ui/styles';

interface AdminPagesEditorProps {
  editLang: Language;
  section: 'home-about' | 'network';
}

export function AdminPagesEditor({ editLang, section }: AdminPagesEditorProps) {
  const { content, updateLanguageDictionary } = useCms();
  const dict = content.translations[editLang];

  function patchDict(updater: (prev: SiteDictionary) => SiteDictionary) {
    updateLanguageDictionary(editLang, updater);
  }

  function updateNetworkList(
    key: 'audiences' | 'cooperation' | 'financing',
    updater: (items: TextCardItem[]) => TextCardItem[],
  ) {
    patchDict((prev) => ({
      ...prev,
      network: {
        ...prev.network,
        [key]: updater(prev.network[key]),
      },
    }));
  }

  if (section === 'network') {
    const groups: { key: 'audiences' | 'cooperation' | 'financing'; title: string }[] = [
      { key: 'audiences', title: dict.network.audiencesEyebrow },
      { key: 'cooperation', title: dict.network.cooperationEyebrow },
      { key: 'financing', title: dict.network.financingEyebrow },
    ];

    return (
      <div className="space-y-8">
        <div className="border-b border-[#c2c3aa] pb-4">
          <h2 className="font-serif text-3xl">Netzwerk ({editLang.toUpperCase()})</h2>
          <p className="mt-1 text-xs text-[#263D62]/75">
            Zielgruppen, Kooperationsansatz und Finanzierungsansatz anpassen.
          </p>
        </div>

        {groups.map((group) => (
          <section
            key={group.key}
            className="space-y-4 border border-[#c2c3aa] bg-[#eeeedd] p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-serif text-2xl">{group.title}</h3>
              <button
                type="button"
                onClick={() =>
                  updateNetworkList(group.key, (items) => [
                    ...items,
                    { title: 'Neuer Eintrag', text: '' },
                  ])
                }
                className="border border-[#65734B] bg-[#FAF6EC] px-3 py-1.5 text-xs font-semibold text-[#65734B] hover:bg-[#65734B] hover:text-white"
              >
                + Hinzufügen
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {dict.network[group.key].map((item, idx) => (
                <div key={idx} className="space-y-3 border border-[#c2c3aa] bg-[#FAF6EC] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#65734B]">0{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateNetworkList(group.key, (items) =>
                          items.filter((_, i) => i !== idx),
                        )
                      }
                      className="text-xs text-red-700 hover:underline"
                    >
                      Entfernen
                    </button>
                  </div>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) =>
                      updateNetworkList(group.key, (items) =>
                        items.map((it, i) => (i === idx ? { ...it, title: e.target.value } : it)),
                      )
                    }
                    className={inputFieldClass}
                  />
                  <textarea
                    rows={3}
                    value={item.text}
                    onChange={(e) =>
                      updateNetworkList(group.key, (items) =>
                        items.map((it, i) => (i === idx ? { ...it, text: e.target.value } : it)),
                      )
                    }
                    className={inputFieldClass}
                  />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="border-b border-[#c2c3aa] pb-4">
        <h2 className="font-serif text-3xl">Startseite &amp; Über uns ({editLang.toUpperCase()})</h2>
        <p className="mt-1 text-xs text-[#263D62]/75">
          Alle Änderungen werden sofort live in der Vorschau übernommen.
        </p>
      </div>

      <section className="space-y-4 border border-[#c2c3aa] bg-[#eeeedd] p-5">
        <h3 className="font-serif text-2xl">Startseite — Hero</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <label className="block text-xs font-semibold">
            Überschrift Zeile 1
            <input
              type="text"
              value={dict.hero.headingLine1}
              onChange={(e) =>
                patchDict((p) => ({ ...p, hero: { ...p.hero, headingLine1: e.target.value } }))
              }
              className={inputFieldClass}
            />
          </label>
          <label className="block text-xs font-semibold">
            Überschrift Zeile 2
            <input
              type="text"
              value={dict.hero.headingLine2}
              onChange={(e) =>
                patchDict((p) => ({ ...p, hero: { ...p.hero, headingLine2: e.target.value } }))
              }
              className={inputFieldClass}
            />
          </label>
          <label className="block text-xs font-semibold">
            Überschrift Zeile 3
            <input
              type="text"
              value={dict.hero.headingLine3}
              onChange={(e) =>
                patchDict((p) => ({ ...p, hero: { ...p.hero, headingLine3: e.target.value } }))
              }
              className={inputFieldClass}
            />
          </label>
        </div>
        <label className="block text-xs font-semibold">
          Beschreibung
          <textarea
            rows={3}
            value={dict.hero.description}
            onChange={(e) =>
              patchDict((p) => ({ ...p, hero: { ...p.hero, description: e.target.value } }))
            }
            className={inputFieldClass}
          />
        </label>
      </section>

      <section className="space-y-4 border border-[#c2c3aa] bg-[#eeeedd] p-5">
        <h3 className="font-serif text-2xl">Startseite — Positionierung &amp; Banner</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-xs font-semibold">
            Positionierung Zeile 1
            <input
              type="text"
              value={dict.home.positioningTitleLine1}
              onChange={(e) =>
                patchDict((p) => ({
                  ...p,
                  home: { ...p.home, positioningTitleLine1: e.target.value },
                }))
              }
              className={inputFieldClass}
            />
          </label>
          <label className="block text-xs font-semibold">
            Positionierung Zeile 2
            <input
              type="text"
              value={dict.home.positioningTitleLine2}
              onChange={(e) =>
                patchDict((p) => ({
                  ...p,
                  home: { ...p.home, positioningTitleLine2: e.target.value },
                }))
              }
              className={inputFieldClass}
            />
          </label>
        </div>
        <label className="block text-xs font-semibold">
          Positionierung Text
          <textarea
            rows={3}
            value={dict.home.positioningBody}
            onChange={(e) =>
              patchDict((p) => ({
                ...p,
                home: { ...p.home, positioningBody: e.target.value },
              }))
            }
            className={inputFieldClass}
          />
        </label>
        <div className="grid gap-4 border-t border-[#c2c3aa]/70 pt-4 md:grid-cols-2">
          <label className="block text-xs font-semibold">
            Netzwerk-Banner Titel
            <input
              type="text"
              value={dict.home.networkTitle}
              onChange={(e) =>
                patchDict((p) => ({
                  ...p,
                  home: { ...p.home, networkTitle: e.target.value },
                }))
              }
              className={inputFieldClass}
            />
          </label>
          <label className="block text-xs font-semibold">
            Unterer CTA-Banner Titel
            <input
              type="text"
              value={dict.ctaBanner.title}
              onChange={(e) =>
                patchDict((p) => ({
                  ...p,
                  ctaBanner: { ...p.ctaBanner, title: e.target.value },
                }))
              }
              className={inputFieldClass}
            />
          </label>
        </div>
        <label className="block text-xs font-semibold">
          Netzwerk-Banner Text
          <textarea
            rows={3}
            value={dict.home.networkBody}
            onChange={(e) =>
              patchDict((p) => ({
                ...p,
                home: { ...p.home, networkBody: e.target.value },
              }))
            }
            className={inputFieldClass}
          />
        </label>
      </section>

      <section className="space-y-4 border border-[#c2c3aa] bg-[#eeeedd] p-5">
        <h3 className="font-serif text-2xl">Über uns</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-xs font-semibold">
            Seitentitel
            <input
              type="text"
              value={dict.subpageHeaders.about.title}
              onChange={(e) =>
                patchDict((p) => ({
                  ...p,
                  subpageHeaders: {
                    ...p.subpageHeaders,
                    about: { ...p.subpageHeaders.about, title: e.target.value },
                  },
                }))
              }
              className={inputFieldClass}
            />
          </label>
          <label className="block text-xs font-semibold">
            Untertitel
            <input
              type="text"
              value={dict.subpageHeaders.about.subtitle}
              onChange={(e) =>
                patchDict((p) => ({
                  ...p,
                  subpageHeaders: {
                    ...p.subpageHeaders,
                    about: { ...p.subpageHeaders.about, subtitle: e.target.value },
                  },
                }))
              }
              className={inputFieldClass}
            />
          </label>
        </div>
        <label className="block text-xs font-semibold">
          Missionstext
          <textarea
            rows={4}
            value={dict.about.visionBody}
            onChange={(e) =>
              patchDict((p) => ({
                ...p,
                about: { ...p.about, visionBody: e.target.value },
              }))
            }
            className={inputFieldClass}
          />
        </label>
      </section>
    </div>
  );
}
