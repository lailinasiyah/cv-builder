import React from 'react';

export default function TextAreaField({ label, error, className = '', rows = 4, ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      <textarea
        rows={rows}
        className={`w-full resize-y rounded-md border bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 ${
          error ? 'border-red-500' : 'border-slate-300'
        }`}
        {...props}
      />
      {error ? <span className="mt-1 block text-xs text-red-600">{error}</span> : null}
    </label>
  );
}
