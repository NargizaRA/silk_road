import { useCms } from '@/context/CmsContext';
import type { Language, ProgramField } from '@/types/navigation';
import { AdminImagePicker } from '@/components/admin/AdminImagePicker';
import { inputFieldClass } from '@/components/ui/styles';
import { moveListItem } from '@/utils/browser';

interface AdminProgramsEditorProps {
  editLang: Language;
}

export function AdminProgramsEditor({ editLang }: AdminProgramsEditorProps) {
  const { content, updateLanguageDictionary } = useCms();
  const dict = content.translations[editLang];
  const fields = dict.programs.fields;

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
                onClick={() => setFields(moveListItem(fields, index, -1))}
                className="border border-[#c2c3aa] bg-[#FAF6EC] px-2.5 py-1 text-xs disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                disabled={index === fields.length - 1}
                onClick={() => setFields(moveListItem(fields, index, 1))}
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

          <AdminImagePicker
            src={prog.image}
            alt={prog.alt}
            onChange={(image) => updateProgram(index, { image })}
          />
        </article>
      ))}
    </div>
  );
}
