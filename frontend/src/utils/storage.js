const DRAFT_KEY = 'japan-cv-draft';

export function loadDraft(fallback) {
  try {
    const saved = localStorage.getItem(DRAFT_KEY);
    return saved ? mergeDraft(fallback, JSON.parse(saved)) : fallback;
  } catch {
    return fallback;
  }
}

export function saveDraft(value) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(value));
}

export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY);
}

function mergeDraft(fallback, saved) {
  if (Array.isArray(fallback)) {
    return Array.isArray(saved) ? saved : fallback;
  }

  if (fallback && typeof fallback === 'object') {
    const next = { ...fallback };
    Object.keys(fallback).forEach((key) => {
      next[key] = mergeDraft(fallback[key], saved?.[key]);
    });
    return next;
  }

  return saved ?? fallback;
}
