
import React, { useState, useCallback } from 'react';
import { generateInitialImage, editImage } from './services/geminiService';
import { Spinner } from './components/Spinner';
import { ImageCard } from './components/ImageCard';
import type { ImageData } from './types';

const App: React.FC = () => {
  const [initialPrompt, setInitialPrompt] = useState<string>('');
  const [editPrompt, setEditPrompt] = useState<string>('');
  const [originalImage, setOriginalImage] = useState<ImageData | null>(null);
  const [editedImage, setEditedImage] = useState<ImageData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!initialPrompt.trim()) {
      setError('Please enter a number to generate an image.');
      return;
    }
    setIsLoading(true);
    setLoadingMessage('Summoning abstract art from the digital ether...');
    setError(null);
    setOriginalImage(null);
    setEditedImage(null);

    try {
      const imageData = await generateInitialImage(initialPrompt);
      setOriginalImage(imageData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during image generation.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, [initialPrompt]);

  const handleEdit = useCallback(async () => {
    if (!editPrompt.trim() || !originalImage) {
      setError('Please enter an edit prompt and ensure an original image exists.');
      return;
    }
    setIsLoading(true);
    setLoadingMessage('Applying creative edits with Gemini...');
    setError(null);
    setEditedImage(null);

    try {
      const imageData = await editImage(editPrompt, originalImage);
      setEditedImage(imageData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during image editing.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, [editPrompt, originalImage]);
  
  const resetApp = () => {
    setInitialPrompt('');
    setEditPrompt('');
    setOriginalImage(null);
    setEditedImage(null);
    setError(null);
    setIsLoading(false);
  };


  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex flex-col items-center justify-center z-50">
          <Spinner />
          <p className="text-xl mt-4 text-gray-300 animate-pulse">{loadingMessage}</p>
        </div>
      )}

      <header className="w-full max-w-6xl text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          Gemini Image Alchemist
        </h1>
        <p className="mt-2 text-lg text-gray-400">Generate abstract art, then transform it with your words.</p>
      </header>

      {error && (
        <div className="w-full max-w-4xl bg-red-800 border border-red-600 text-white px-4 py-3 rounded-lg relative mb-6" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
          <button onClick={() => setError(null)} className="absolute top-0 bottom-0 right-0 px-4 py-3">
            <svg className="fill-current h-6 w-6 text-red-200" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><title>Close</title><path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z"/></svg>
          </button>
        </div>
      )}

      <main className="w-full max-w-6xl flex-grow">
        {!originalImage ? (
          <div className="bg-gray-800/50 p-6 md:p-8 rounded-2xl shadow-lg border border-gray-700 flex flex-col items-center transition-all duration-300">
            <label htmlFor="initial-prompt" className="text-xl font-semibold mb-3">Enter a Number</label>
            <p className="text-gray-400 mb-6 text-center">Let's create an abstract painting based on your number.</p>
            <div className="flex w-full max-w-md">
              <input
                id="initial-prompt"
                type="text"
                value={initialPrompt}
                onChange={(e) => setInitialPrompt(e.target.value)}
                placeholder="e.g., 42"
                className="flex-grow bg-gray-700 text-white placeholder-gray-500 border border-gray-600 rounded-l-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              />
              <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="bg-purple-600 text-white font-bold px-6 py-3 rounded-r-lg hover:bg-purple-700 disabled:bg-purple-900 disabled:cursor-not-allowed transition-all duration-300"
              >
                Generate
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ImageCard title="Original" imageData={originalImage} />
              <ImageCard title="Edited" imageData={editedImage} isLoading={isLoading && !!editPrompt && !editedImage} />
            </div>
            <div className="bg-gray-800/50 p-6 md:p-8 rounded-2xl shadow-lg border border-gray-700 flex flex-col items-center">
              <label htmlFor="edit-prompt" className="text-xl font-semibold mb-3">Describe Your Edit</label>
              <p className="text-gray-400 mb-6 text-center">Now, what changes would you like to see? e.g., "Add a retro filter"</p>
              <div className="flex w-full max-w-xl">
                <input
                  id="edit-prompt"
                  type="text"
                  value={editPrompt}
                  onChange={(e) => setEditPrompt(e.target.value)}
                  placeholder="e.g., Make it look like a cubist painting"
                  className="flex-grow bg-gray-700 text-white placeholder-gray-500 border border-gray-600 rounded-l-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-300"
                  onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
                />
                <button
                  onClick={handleEdit}
                  disabled={isLoading}
                  className="bg-pink-600 text-white font-bold px-6 py-3 rounded-r-lg hover:bg-pink-700 disabled:bg-pink-900 disabled:cursor-not-allowed transition-all duration-300"
                >
                  Edit
                </button>
              </div>
            </div>
            <div className="text-center mt-4">
              <button
                onClick={resetApp}
                className="bg-gray-600 text-white font-bold px-6 py-3 rounded-lg hover:bg-gray-700 transition-all duration-300"
              >
                Start Over
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
