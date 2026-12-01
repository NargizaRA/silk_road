import { useCms } from '@/context/CmsContext';
import type { Language } from '@/types/navigation';
import { inputFieldClass } from '@/components/ui/styles';
import { openSimplifiedReceiptPrintView } from '@/utils/donation';

interface AdminSettingsEditorProps {
  editLang: Language;
}

export function AdminSettingsEditor({ editLang }: AdminSettingsEditorProps) {
  const { content, updateDonationConfig, updateSocialLinks, updateLanguageDictionary } = useCms();
  const bank = content.donationConfig;
  const socials = content.socialLinks;
  const dict = content.translations[editLang];

  return (
    <div className="space-y-8">
      <div className="border-b border-[#c2c3aa] pb-4">
        <h2 className="font-serif text-3xl">Bank, Spenden, Social Media &amp; Rechtliches</h2>
        <p className="mt-1 text-xs text-[#263D62]/75">
          Änderungen an IBAN und BIC aktualisieren automatisch den GiroCode (QR-Code) und den
          vereinfachten Spendennachweis.
        </p>
      </div>

      {/* Bank & Donation Settings */}
      <div className="space-y-4 border border-[#c2c3aa] bg-[#eeeedd] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-serif text-2xl">Bankverbindung &amp; Spenden</h3>
          <button
            type="button"
            onClick={() => openSimplifiedReceiptPrintView(editLang, 50, bank)}
            className="border border-[#65734B] bg-[#FAF6EC] px-3 py-1.5 text-xs font-semibold text-[#65734B] transition hover:bg-[#65734B] hover:text-white"
          >
            Spendennachweis-Vorschau öffnen ↗
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-xs font-semibold">
            Kontoinhaber / Empfänger
            <input
              type="text"
              value={bank.recipient}
              onChange={(e) => updateDonationConfig({ ...bank, recipient: e.target.value })}
              className={inputFieldClass}
            />
          </label>
          <label className="block text-xs font-semibold">
            Grenze für vereinfachten Nachweis (EUR)
            <input
              type="number"
              min={1}
              value={bank.simplifiedReceiptLimitEur}
              onChange={(e) =>
                updateDonationConfig({
                  ...bank,
                  simplifiedReceiptLimitEur: Number(e.target.value) || 300,
                })
              }
              className={inputFieldClass}
            />
          </label>
          <label className="block text-xs font-semibold">
            IBAN
            <input
              type="text"
              value={bank.iban}
              onChange={(e) =>
                updateDonationConfig({ ...bank, iban: e.target.value, isPlaceholder: false })
              }
              className={`${inputFieldClass} font-mono`}
            />
          </label>
          <label className="block text-xs font-semibold">
            BIC
            <input
              type="text"
              value={bank.bic}
              onChange={(e) =>
                updateDonationConfig({ ...bank, bic: e.target.value, isPlaceholder: false })
              }
              className={`${inputFieldClass} font-mono`}
            />
          </label>
        </div>

        <label className="block text-xs font-semibold">
          Hinweis zum Freistellungsbescheid / Finanzamt (DE)
          <textarea
            rows={2}
            value={bank.taxNoticeDe}
            onChange={(e) => updateDonationConfig({ ...bank, taxNoticeDe: e.target.value })}
            className={inputFieldClass}
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block text-xs font-semibold">
            Tax Office Notice (EN)
            <textarea
              rows={2}
              value={bank.taxNoticeEn}
              onChange={(e) => updateDonationConfig({ ...bank, taxNoticeEn: e.target.value })}
              className={inputFieldClass}
            />
          </label>
          <label className="block text-xs font-semibold">
            Примечание Finanzamt (RU)
            <textarea
              rows={2}
              value={bank.taxNoticeRu}
              onChange={(e) => updateDonationConfig({ ...bank, taxNoticeRu: e.target.value })}
              className={inputFieldClass}
            />
          </label>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="space-y-4 border border-[#c2c3aa] bg-[#eeeedd] p-5">
        <h3 className="font-serif text-2xl">Social-Media-Links (Footer)</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {socials.map((social, idx) => (
            <label key={social.id} className="block text-xs font-semibold">
              {social.label} URL
              <input
                type="url"
                value={social.href}
                onChange={(e) =>
                  updateSocialLinks(
                    socials.map((item, i) =>
                      i === idx ? { ...item, href: e.target.value } : item,
                    ),
                  )
                }
                className={inputFieldClass}
              />
            </label>
          ))}
        </div>
      </div>

      {/* Legal Notices */}
      <div className="space-y-4 border border-[#c2c3aa] bg-[#eeeedd] p-5">
        <h3 className="font-serif text-2xl">
          Impressum &amp; Datenschutz ({editLang.toUpperCase()})
        </h3>
        <label className="block text-xs font-semibold">
          {dict.footer.imprintLabel}
          <textarea
            rows={4}
            value={dict.footer.imprintText}
            onChange={(e) =>
              updateLanguageDictionary(editLang, (prev) => ({
                ...prev,
                footer: { ...prev.footer, imprintText: e.target.value },
              }))
            }
            className={inputFieldClass}
          />
        </label>
        <label className="block text-xs font-semibold">
          {dict.footer.privacyLabel}
          <textarea
            rows={4}
            value={dict.footer.privacyText}
            onChange={(e) =>
              updateLanguageDictionary(editLang, (prev) => ({
                ...prev,
                footer: { ...prev.footer, privacyText: e.target.value },
              }))
            }
            className={inputFieldClass}
          />
        </label>
      </div>
    </div>
  );
}
