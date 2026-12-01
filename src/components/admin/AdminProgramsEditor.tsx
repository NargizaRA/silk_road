import { useState } from 'react';
import { useCms } from '@/context/CmsContext';
import type { Language, ProgramField } from '@/types/navigation';
import { inputFieldClass } from '@/components/ui/styles';
import { BUILTIN_IMAGES, resizeImageToDataUrl } from '@/utils/adminAuth';

interface AdminProgramsEditorProps {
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

export function AdminProgramsEditor({ editLang }: AdminProgramsEditorProps) {
  const { content, updateLanguageDictionary } = useCms();
  const dict = content.translations[editLang];
  const fields = dict.programs.fields;
  const [uploadError, setUploadError] = useState('');

  function setFields(next: ProgramField[]) {
    updateLanguageDictionary(editLang, (prev) => ({
      ...prev,
      programs: { ...prev.programs, fields: next },
    }));
  }

  function updateProgram(index: number, patch: Partial<ProgramField>) {
    setFields(fields.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  function addProgram() {
    const nextItem: ProgramField = {
      id: `program-${Date.now()}`,
      tag:
        editLang === 'ru'
          ? 'Новое направление'
          : editLang === 'en'
            ? 'New Area'
            : 'Neues Handlungsfeld',
      title:
        editLang === 'ru'
          ? 'Заголовок программы'
          : editLang === 'en'
            ? 'Program Title'
            : 'Programmtitel',
      image: '/images/hero/silk-road-01.jpg',
      alt: 'Silk Road Connect Too Program',
      text: '',
    };
    setFields([...fields, nextItem]);
  }

  async function handleImageUpload(index: number, file: File | undefined) {
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      updateProgram(index, { image: dataUrl });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Bild-Upload fehlgeschlagen.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#c2c3aa] pb-4">
        <div>
          <h2 className="font-serif text-3xl">Programme ({editLang.toUpperCase()})</h2>
          <p className="mt-1 text-xs text-[#263D62]/75">
            Einleitungstext und Programmkarten bearbeiten, neu anordnen oder ergänzen.
          </p>
        </div>
        <button
          type="button"
          onClick={addProgram}
          className="min-h-11 rounded-sm bg-[#65734B] px-5 text-xs font-semibold text-white transition hover:bg-[#263D62]"
        >
          + Neues Programm
        </button>
      </div>

      {uploadError && <p className="text-xs font-semibold text-red-700">{uploadError}</p>}

      <div className="border border-[#c2c3aa] bg-[#eeeedd] p-5">
        <label className="block text-xs font-semibold">
          Einleitungstext der Seite
          <textarea
            rows={2}
            value={dict.programs.intro}
            onChange={(e) =>
              updateLanguageDictionary(editLang, (prev) => ({
                ...prev,
                programs: { ...prev.programs, intro: e.target.value },
              }))
            }
            className={inputFieldClass}
          />
        </label>
      </div>

      {fields.map((prog, index) => (
        <article key={prog.id} className="space-y-4 border border-[#c2c3aa] bg-[#eeeedd] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#c2c3aa]/70 pb-3">
            <span className="font-serif text-2xl">{prog.tag || 'Programm'}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => setFields(moveItem(fields, index, -1))}
                className="border border-[#c2c3aa] bg-[#FAF6EC] px-2.5 py-1 text-xs disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                disabled={index === fields.length - 1}
                onClick={() => setFields(moveItem(fields, index, 1))}
                className="border border-[#c2c3aa] bg-[#FAF6EC] px-2.5 py-1 text-xs disabled:opacity-40"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => setFields(fields.filter((_, i) => i !== index))}
                className="border border-red-300 bg-[#FAF6EC] px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-700 hover:text-white"
              >
                Löschen
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-xs font-semibold">
              Kategorie / Tag
              <input
                type="text"
                value={prog.tag}
                onChange={(e) => updateProgram(index, { tag: e.target.value })}
                className={inputFieldClass}
              />
            </label>
            <label className="block text-xs font-semibold">
              Titel
              <input
                type="text"
                value={prog.title}
                onChange={(e) => updateProgram(index, { title: e.target.value })}
                className={inputFieldClass}
              />
            </label>
          </div>

          <label className="block text-xs font-semibold">
            Beschreibung
            <textarea
              rows={3}
              value={prog.text}
              onChange={(e) => updateProgram(index, { text: e.target.value })}
              className={inputFieldClass}
            />
          </label>

          <div className="grid items-end gap-4 border-t border-[#c2c3aa]/70 pt-4 md:grid-cols-[120px_1fr_auto]">
            <img
              src={prog.image}
              alt={prog.alt}
              className="h-20 w-28 border border-[#c2c3aa] object-cover"
            />
            <label className="block text-xs font-semibold">
              Vorhandenes Foto wählen
              <select
                value={BUILTIN_IMAGES.some((b) => b.path === prog.image) ? prog.image : ''}
                onChange={(e) => {
                  if (e.target.value) updateProgram(index, { image: e.target.value });
                }}
                className={inputFieldClass}
              >
                <option value="">— Foto wählen —</option>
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
