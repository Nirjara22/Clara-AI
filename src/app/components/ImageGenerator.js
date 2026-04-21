'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [numImages, setNumImages] = useState(1);

  const mockImages = [
    '/api/placeholder?w=400&h=400',
    '/api/placeholder?w=400&h=400',
    '/api/placeholder?w=400&h=400',
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) {
      alert('Please enter a prompt');
      return;
    }

    setLoading(true);
    try {
      // Mock implementation - replace with actual API
      setTimeout(() => {
        setImages(mockImages.slice(0, numImages));
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Error:', error);
      alert('Error generating images');
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="container-max">
        {/* Header */}
        <div className="mb-8 animate-slideInDown">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🎨 Image Generator</h1>
          <p className="text-gray-600">Create concept visualizations and diagrams</p>
        </div>

        {/* Input Section */}
        <div className="card mb-8 animate-slideInUp">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Generate Images</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Prompt */}
            <div className="input-group">
              <label className="input-label">✍️ Describe What You Want</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., Water cycle diagram, photosynthesis process, DNA structure..."
                className="input-textarea"
                rows="4"
              />
              <p className="text-sm text-gray-500 mt-2">
                💡 Be specific: mention subject, style, and details
              </p>
            </div>

            {/* Number of Images */}
            <div className="input-group">
              <label className="input-label">🖼️ Number of Images</label>
              <div className="flex gap-4">
                {[1, 2, 3, 4].map((num) => (
                  <label key={num} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="numImages"
                      value={num}
                      checked={numImages === num}
                      onChange={(e) => setNumImages(parseInt(e.target.value))}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-700">{num}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg"
            >
              {loading ? (
                <>
                  <span className="inline-block animate-spin">⏳</span> Generating...
                </>
              ) : (
                <>🎨 Generate Images</>
              )}
            </button>
          </form>
        </div>

        {/* Gallery */}
        {images.length > 0 && (
          <div className="animate-fadeIn">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">📸 Generated Images</h2>
            <div className="grid-auto gap-6">
              {images.map((img, idx) => (
                <div key={idx} className="card overflow-hidden group">
                  <div className="bg-gray-200 h-64 flex items-center justify-center text-6xl relative overflow-hidden">
                    🖼️
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 group-hover:opacity-0 transition"></div>
                  </div>
                  <div className="p-4 space-y-3">
                    <h3 className="font-bold text-gray-900">Generated Image {idx + 1}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{prompt}</p>
                    <div className="flex gap-2">
                      <button className="btn btn-primary flex-1">
                        ⬇️ Download
                      </button>
                      <button className="btn btn-secondary flex-1">
                        ➕ Variations
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tips */}
        {!images.length && !loading && (
          <div className="card bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 text-center animate-fadeIn">
            <div className="text-6xl mb-4">🎨</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No Images Generated Yet</h3>
            <p className="text-gray-600 mb-6">Describe your concept above and AI will create custom images</p>

            <div className="grid-3 gap-4 mt-8">
              <div className="bg-white p-4 rounded-lg">
                <div className="text-4xl mb-2">📚</div>
                <strong className="text-gray-900">Diagrams</strong>
                <p className="text-sm text-gray-600">Process flows, structures</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="text-4xl mb-2">🔬</div>
                <strong className="text-gray-900">Scientific</strong>
                <p className="text-sm text-gray-600">Cell, atoms, molecules</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="text-4xl mb-2">🗺️</div>
                <strong className="text-gray-900">Maps</strong>
                <p className="text-sm text-gray-600">Geographic, historical</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}