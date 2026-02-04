import React from 'react';
import Translator from './components/Translator';
import './App.css';

function App(): React.ReactElement {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold text-gray-800 text-center">
            Text Translator
          </h1>
          <p className="text-sm text-gray-500 text-center mt-1">
            Type English text and translate it to your favourite language.
          </p>
        </header>

        <main>
          <Translator />
        </main>
      </div>
    </div>
  );
}

export default App;
