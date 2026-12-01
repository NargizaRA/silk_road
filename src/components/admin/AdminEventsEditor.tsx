import { useState } from 'react';
import { useCms } from '@/context/CmsContext';
import type { EventCategoryId, EventFormat, Language } from '@/types/navigation';
import { inputFieldClass } from '@/components/ui/styles';
import { BUILTIN_IMAGES, resizeImageToDataUrl } from '@/utils/adminAuth';

interface AdminEventsEditorProps {
  editLang: Language;
}

function moveItem<T>(items: T[], index: number, dir: -1 | 1): T[] {
  const target = index + dir;
  if (target < 0 || target >= items.length) return items;
  const copy = [...items];
  const [moved] = copy.splice(index, 1);
  copy.splice(target, 0, moved);
  return copy;
}

export function AdminEventsEditor({ editLang }: AdminEventsEditorProps) {
  const { content, updateLanguageDictionary } = useCms();
  const dict = content.translations[editLang];
  const events = dict.events.formats;
  const [uploadError, setUploadError] = useState('');

  function setEvents(next: EventFormat[]) {
    updateLanguageDictionary(editLang, (prev) => ({
      ...prev,
      events: { ...prev.events, formats: next },
    }));
  }

  function updateEvent(index: number, patch: Partial<EventFormat>) {
    setEvents(events.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  function addEvent() {
    const newItem: EventFormat = {
      id: `event-${Date.now()}`,
      title:
        editLang === 'ru'
          ? 'Новое мероприятие'
          : editLang === 'en'
            ? 'New Event'
            : 'Neue Veranstaltung',
      date:
        editLang === 'ru'
          ? '10 октября 2027 · Берлин'
          : editLang === 'en'
            ? 'October 10, 2027 · Berlin'
            : '10. Oktober 2027 · Berlin',
      status: 'upcoming',
      category: 'networking',
      categoryLabel: dict.events.categories.networking,
      image: '/images/hero/silk-road-03.jpg',
      alt: 'Silk Road Connect Too Event',
      text: '',
    };
    setEvents([newItem, ...events]);
  }

  async function handleImageUpload(index: number, file: File | undefined) {
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      updateEvent(index, { image: dataUrl });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Bild-Upload fehlgeschlagen.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#c2c3aa] pb-4">
        <div>
          <h2 className="font-serif text-3xl">Veranstaltungen ({editLang.toUpperCase()})</h2>
          <p className="mt-1 text-xs text-[#263D62]/75">
            Termine, Status (bevorstehend / vergangen), Beschreibung und Fotos direkt bearbeiten.
          </p>
        </div>
        <button
          type="button"
          onClick={addEvent}
          className="min-h-11 rounded-sm bg-[#65734B] px-5 text-xs font-semibold text-white transition hover:bg-[#263D62]"
        >
          + Neue Veranstaltung
        </button>
      </div>

      {uploadError && <p className="text-xs font-semibold text-red-700">{uploadError}</p>}

      {events.map((ev, index) => (
        <article key={ev.id} className="space-y-4 border border-[#c2c3aa] bg-[#eeeedd] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#c2c3aa]/70 pb-3">
            <span className="font-serif text-2xl">{ev.title || 'Unbenannt'}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => setEvents(moveItem(events, index, -1))}
                className="border border-[#c2c3aa] bg-[#FAF6EC] px-2.5 py-1 text-xs disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                disabled={index === events.length - 1}
                onClick={() => setEvents(moveItem(events, index, 1))}
                className="border border-[#c2c3aa] bg-[#FAF6EC] px-2.5 py-1 text-xs disabled:opacity-40"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => setEvents(events.filter((_, i) => i !== index))}
                className="border border-red-300 bg-[#FAF6EC] px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-700 hover:text-white"
              >
                Löschen
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-xs font-semibold">
              Titel
              <input
                type="text"
                value={ev.title}
                onChange={(e) => updateEvent(index, { title: e.target.value })}
                className={inputFieldClass}
              />
            </label>
            <label className="block text-xs font-semibold">
              Datum &amp; Ort (z. B. 15. Mai 2027 · Berlin)
              <input
                type="text"
                value={ev.date}
                onChange={(e) => updateEvent(index, { date: e.target.value })}
                className={inputFieldClass}
              />
            </label>
            <label className="block text-xs font-semibold">
              Status
              <select
                value={ev.status}
                onChange={(e) =>
                  updateEvent(index, { status: e.target.value as 'upcoming' | 'past' })
                }
                className={inputFieldClass}
              >
                <option value="upcoming">Bevorstehend (Upcoming)</option>
                <option value="past">Vergangen (Past)</option>
              </select>
            </label>
            <label className="block text-xs font-semibold">
              Kategorie
              <select
                value={ev.category}
                onChange={(e) => {
                  const cat = e.target.value as Exclude<EventCategoryId, 'all'>;
                  updateEvent(index, {
                    category: cat,
                    categoryLabel: dict.events.categories[cat],
                  });
                }}
                className={inputFieldClass}
              >
                <option value="conference">{dict.events.categories.conference}</option>
                <option value="country">{dict.events.categories.country}</option>
                <option value="networking">{dict.events.categories.networking}</option>
              </select>
            </label>
          </div>

          <label className="block text-xs font-semibold">
            Beschreibung
            <textarea
              rows={3}
              value={ev.text}
              onChange={(e) => updateEvent(index, { text: e.target.value })}
              className={inputFieldClass}
            />
          </label>

          <div className="grid items-end gap-4 border-t border-[#c2c3aa]/70 pt-4 md:grid-cols-[120px_1fr_auto]">
            <img
              src={ev.image}
              alt={ev.alt}
              className="h-20 w-28 border border-[#c2c3aa] object-cover"
            />
            <label className="block text-xs font-semibold">
              Bild auswählen oder URL einfügen
              <select
                value={BUILTIN_IMAGES.some((b) => b.path === ev.image) ? ev.image : ''}
                onChange={(e) => {
                  if (e.target.value) updateEvent(index, { image: e.target.value });
                }}
                className={inputFieldClass}
              >
                <option value="">— Vorhandenes Foto wählen —</option>
                {BUILTIN_IMAGES.map((img) => (
                  <option key={img.path} value={img.path}>
                    {img.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="inline-flex min-h-12 cursor-pointer items-center border border-[#65734B] bg-[#FAF6EC] px-4 text-xs font-semibold text-[#65734B] hover:bg-[#65734B] hover:text-white">
              Eigenes Foto hochladen
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImageUpload(index, e.target.files?.[0])}
              />
            </label>
          </div>
        </article>
      ))}
    </div>
  );
}
