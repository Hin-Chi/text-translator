import React, { useEffect, useState } from 'react';
import { fetchLanguages, translateText } from '../services/api';

export default function Translator(): React.ReactElement {
  const [text, setText] = useState<string>('Hello world');
  const [target, setTarget] = useState<string>('es');
  const [languages, setLanguages] = useState<Record<string, string>>({});
  const [translated, setTranslated] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchLanguages()
      .then((res) => {
        if (mounted && res && res.languages) {
          setLanguages(res.languages);
          // choose first language if none selected
          const first = Object.keys(res.languages)[0];
          if (first) setTarget((prev) => prev || first);
        }
      })
      .catch(() => {
        if (mounted) setError('Failed to load languages');
      });

    return () => {
      mounted = false;
    };
  }, []);

  async function handleTranslate() {
    setError(null);
    setTranslated('');
    if (!text.trim()) {
      setError('Please enter text to translate.');
      return;
    }

    setLoading(true);
    try {
      const res = await translateText(text, target);
      if (res && res.translated_text) {
        setTranslated(res.translated_text);
      } else if (res && res.error) {
        setError(res.error);
      } else {
        setError('Unexpected response from server');
      }
    } catch (e: any) {
      setError(e?.message || 'Translation failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-white shadow rounded-lg p-6">
      <div className="grid grid-cols-1 gap-4">
        <label className="flex flex-col">
          <span className="text-sm font-medium text-gray-700 mb-1">English text</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            className="border rounded p-2 resize-y focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </label>

        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Target language</label>
            <select
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="w-full border rounded p-2 focus:outline-none"
            >
              {Object.entries(languages).map(([code, name]) => (
                <option key={code} value={code}>
                  {name} ({code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <button
              onClick={handleTranslate}
              className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? 'Translating...' : 'Translate'}
            </button>
          </div>
        </div>

        {error && <div className="text-sm text-red-600">{error}</div>}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Translation</label>
          <div className="min-h-[80px] border rounded p-3 bg-gray-50 text-black">
            {loading ? <span className="text-gray-500">Translating...</span> : translated || <span className="text-gray-400">Translation will appear here</span>}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={() => {
              if (translated) navigator.clipboard.writeText(translated);
            }}
            className="px-3 py-1 text-sm border rounded "
          >
            Copy
          </button>
        </div>
      </div>
    </section>
  );
}

