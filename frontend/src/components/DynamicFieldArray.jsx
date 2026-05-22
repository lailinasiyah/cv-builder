import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import InputField from './InputField.jsx';
import SelectField from './SelectField.jsx';

export default function DynamicFieldArray({ title, items, fields, onChange, onAdd, onRemove, error }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
          {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : null}
        </div>
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex h-9 items-center gap-2 rounded-md bg-slate-900 px-3 text-sm font-medium text-white hover:bg-slate-700"
        >
          <Plus size={16} />
          Add
        </button>
      </div>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="rounded-md border border-slate-200 bg-slate-50 p-3">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">Item {index + 1}</span>
              <button
                type="button"
                onClick={() => onRemove(index)}
                disabled={items.length === 1}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 text-slate-600 hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                aria-label={`Remove ${title} item ${index + 1}`}
                title="Remove"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {fields.map((field) => {
                const FieldComponent = field.options ? SelectField : InputField;
                return (
                  <FieldComponent
                    key={field.name}
                    label={field.label}
                    type={field.type || 'text'}
                    options={field.options}
                    value={item[field.name] || ''}
                    onChange={(event) => onChange(index, field.name, event.target.value)}
                    className={field.full ? 'md:col-span-2' : ''}
                    placeholder={field.placeholder || ''}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
