import React, { useState } from 'react';
import { Loader2, UploadCloud } from 'lucide-react';
import { uploadXlsxToDrive } from '../services/googleDriveService.js';

const DRIVE_FOLDER_URL = 'https://drive.google.com/drive/folders/1bNriRdBrMojiSy4NTxqcirYntauqAXZt?usp=sharing';

export default function ExportPreview({ cv, fileUrl, fileBlob, filename, onStatusChange }) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  async function handleUpload() {
    setIsUploading(true);
    setUploadedFile(null);
    onStatusChange?.('Signing in to Google Drive...');

    try {
      const file = await uploadXlsxToDrive(fileBlob, filename);
      setUploadedFile(file);
      onStatusChange?.(`Uploaded to Google Drive: ${file.name}`);
    } catch (error) {
      onStatusChange?.(error.message);
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <aside className="sticky top-4 h-fit rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="mb-3 text-base font-semibold text-slate-900">XLSX Export</h2>
      {fileUrl ? (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <p className="font-semibold">Template XLSX generated.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={fileUrl} download={filename} className="inline-flex rounded-md bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800">
              Download again
            </a>
            <button type="button" onClick={handleUpload} disabled={isUploading || !fileBlob} className="inline-flex items-center gap-2 rounded-md border border-emerald-700 bg-white px-3 py-2 text-sm font-medium text-emerald-800 hover:bg-emerald-100 disabled:cursor-wait disabled:opacity-70">
              {isUploading ? <Loader2 className="animate-spin" size={16} /> : <UploadCloud size={16} />}
              Upload to Google Drive
            </button>
          </div>
          {uploadedFile ? (
            <a href={uploadedFile.webViewLink || DRIVE_FOLDER_URL} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-medium text-emerald-800 underline">
              Open uploaded file
            </a>
          ) : null}
        </div>
      ) : (
        <div className="rounded-md border border-slate-300 bg-white p-4 text-sm text-slate-700">
          <div className="mb-4 flex items-start justify-between gap-4 border-b border-slate-300 pb-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">Japan Curriculum Vitae</p>
              <h3 className="mt-1 text-xl font-bold text-slate-950">{cv.biodata.fullName || 'Full Name'}</h3>
              <p className="text-sm text-slate-600">{cv.biodata.furigana || 'Furigana'}</p>
            </div>
            <div className="h-28 w-24 overflow-hidden rounded border border-slate-300 bg-slate-100">
              {cv.photo?.dataUrl ? <img src={cv.photo.dataUrl} alt="" className="h-full w-full object-cover" /> : null}
            </div>
          </div>
          <dl className="grid gap-2 text-xs">
            <PreviewRow label="Birth Date" value={cv.biodata.birthDate} />
            <PreviewRow label="Nationality" value={cv.biodata.nationality} />
            <PreviewRow label="Education" value={cv.education?.[0]?.school} />
            <PreviewRow label="Qualification" value={cv.qualifications?.[0]?.name} />
            <PreviewRow label="Purpose" value={cv.other?.purpose} />
            <PreviewRow label="Template" value="!FORMAT CV LPK MSS NEW.xlsx base" />
          </dl>
        </div>
      )}
    </aside>
  );
}

function PreviewRow({ label, value }) {
  return (
    <div className="grid grid-cols-[120px_1fr] gap-2 border-b border-slate-100 pb-2">
      <dt className="font-semibold text-slate-600">{label}</dt>
      <dd className="text-slate-900">{value || '-'}</dd>
    </div>
  );
}
