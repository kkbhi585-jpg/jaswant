
import React, { useState } from 'react';
import { Header } from './components/Header';
import { UrlInputForm } from './components/UrlInputForm';
import { TextOutputDisplay } from './components/TextOutputDisplay';
import { extractTextFromUrl } from './services/geminiService';

const App: React.FC = () => {
  const [extractedText, setExtractedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExtract = async (url: string) => {
    if (!url) {
      setError('Please enter a website URL.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setExtractedText('');

    try {
      const text = await extractTextFromUrl(url);
      setExtractedText(text);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
      setError(`Failed to extract text. ${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="flex-grow container mx-auto max-w-7xl mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
          <div className="flex flex-col">
            <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Input URL</h2>
            <UrlInputForm onExtract={handleExtract} isLoading={isLoading} />
          </div>
          <div className="flex flex-col">
             <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Extracted Text</h2>
            <TextOutputDisplay
              text={extractedText}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
      <footer className="text-center mt-8 text-gray-500 text-sm">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
