const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export async function fetchLanguages(): Promise<any> {
  const res = await fetch(`${API_BASE}/api/languages`);
  if (!res.ok) throw new Error('Failed to fetch languages');
  return res.json();
}

export async function translateText(text: string, target: string): Promise<any> {
  const res = await fetch(`${API_BASE}/api/translate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text, target_language: target }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || 'Translation failed');
  return data;
}

