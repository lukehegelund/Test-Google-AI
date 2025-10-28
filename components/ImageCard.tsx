
import React from 'react';
import type { ImageData } from '../types';

interface ImageCardProps {
  title: string;
  imageData: ImageData | null;
  isLoading?: boolean;
}

export const ImageCard: React.FC<ImageCardProps> = ({ title, imageData, isLoading }) => {
  return (
    <div className="bg-gray-800/50 p-4 rounded-2xl shadow-lg border border-gray-700 flex flex-col items-center transition-all duration-300 aspect-square">
      <h2 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-400">{title}</h2>
      <div className="w-full h-full bg-gray-900/50 rounded-lg flex items-center justify-center overflow-hidden">
        {isLoading ? (
            <div className="flex flex-col items-center text-gray-400">
                <svg className="animate-spin h-8 w-8 text-pink-400 mb-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Editing...</span>
            </div>
        ) : imageData ? (
          <img
            src={`data:${imageData.mimeType};base64,${imageData.base64}`}
            alt={title}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="text-center text-gray-500 p-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p>Your masterpiece will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};
