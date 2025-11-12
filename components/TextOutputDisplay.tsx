
import React, { useState, useEffect } from 'react';
import { Loader } from './Loader';
import { ClipboardIcon, CheckIcon, AlertTriangleIcon } from './icons';

interface TextOutputDisplayProps {
  text: string;
  isLoading: boolean;
  error: string | null;
}

export const TextOutputDisplay: React.FC<TextOutputDisplayProps> = ({ text, isLoading, error }) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (isCopied) {
      const timer = setTimeout(() => setIsCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isCopied]);

  const handleCopy = () => {
    if (text) {
      navigator.clipboard.writeText(text);
      setIsCopied(true);
    }
  };
  
  const hasContent = !isLoading && !error && text;

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 flex-grow flex flex-col relative min-h-[300px] lg:min-h-0">
      {hasContent && (
        <button
          onClick={handleCopy}
          className="absolute top-4 right-4 bg-gray-700 hover:bg-gray-600 text-gray-300 font-medium py-2 px-3 rounded-lg flex items-center gap-2 transition-colors text-sm"
        >
          {isCopied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <ClipboardIcon className="w-5 h-5" />}
          {isCopied ? 'Copied!' : 'Copy'}
        </button>
      )}

      <div className="flex-grow overflow-y-auto pr-2">
        {isLoading && <Loader />}
        {error && (
          <div className="flex flex-col items-center justify-center h-full text-red-400">
             <AlertTriangleIcon className="w-12 h-12 mb-4"/>
            <p className="font-semibold">An Error Occurred</p>
            <p className="text-center text-sm mt-2">{error}</p>
          </div>
        )}
        {!isLoading && !error && !text && (
          <div className="flex items-center justify-center h-full text-gray-500">
            <p>Extracted text will appear here...</p>
          </div>
        )}
        {hasContent && (
          <pre className="whitespace-pre-wrap text-gray-300 font-sans text-base leading-relaxed">
            {text}
          </pre>
        )}
      </div>
    </div>
  );
};
