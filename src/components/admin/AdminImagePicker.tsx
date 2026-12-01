import { useState } from 'react';
import { inputFieldClass } from '@/components/ui/styles';
import { BUILTIN_IMAGES, resizeImageToDataUrl } from '@/utils/adminAuth';

interface AdminImagePickerProps {
  src: string;
  alt: string;
  onChange: (nextSrc: string) => void;
}

export function AdminImagePicker({ src, alt, onChange }: AdminImagePickerProps) {
  const [uploadError, setUploadError] = useState('');

  async function handleFileSelect(file: File | undefined) {
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      onChange(dataUrl);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Bild-Upload fehlgeschlagen.');
    }
  }

  return (
    <div className="space-y-2 border-t border-[#c2c3aa]/70 pt-4">
      <div className="grid items-end gap-4 md:grid-cols-[120px_1fr_auto]">
        <img src={src} alt={alt} className="h-20 w-28 border border-[#c2c3aa] object-cover" />
        <label className="block text-xs font-semibold">
          Vorhandenes Foto wählen
          <select
            value={BUILTIN_IMAGES.some((img) => img.path === src) ? src : ''}
            onChange={(e) => {
              if (e.target.value) onChange(e.target.value);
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
        <label className="inline-flex min-h-12 cursor-pointer items-center border border-[#65734B] bg-[#FAF6EC] px-4 text-xs font-semibold text-[#65734B] transition hover:bg-[#65734B] hover:text-white">
          Eigenes Foto hochladen
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFileSelect(e.target.files?.[0])}
          />
        </label>
      </div>
      {uploadError && <p className="text-xs font-semibold text-red-700">{uploadError}</p>}
    </div>
  );
}
