import React from 'react';
import { ImageUp } from 'lucide-react';

export default function PhotoUpload({ photo, onChange }) {
  function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      onChange({ name: file.name, type: file.type, dataUrl: reader.result });
    };
    reader.readAsDataURL(file);
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="mb-3 text-base font-semibold text-slate-900">Photo</h2>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex h-40 w-32 items-center justify-center overflow-hidden rounded-md border border-slate-300 bg-slate-100">
          {photo?.dataUrl ? (
            <img src={photo.dataUrl} alt="CV preview" className="h-full w-full object-cover" />
          ) : (
            <ImageUp className="text-slate-400" size={36} />
          )}
        </div>
        <label className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md border border-slate-300 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50">
          Upload Photo
          <input type="file" accept="image/png,image/jpeg" className="sr-only" onChange={handleFile} />
        </label>
      </div>
    </section>
  );
}
