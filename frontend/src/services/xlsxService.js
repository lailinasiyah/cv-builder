const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function generateCvXlsx(cv) {
  const response = await fetch(`${API_URL}/api/cv/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cv)
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Failed to generate XLSX');
  }

  return response.blob();
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
