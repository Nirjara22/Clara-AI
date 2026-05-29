'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [numImages, setNumImages] = useState(1);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!prompt.trim()) {
      alert('Please enter a prompt');
      return;
    }

    setLoading(true);

    try {
      const generatedImages = [];

      for (let i = 0; i < numImages; i++) {
        const response = await fetch('/api/image-generate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ prompt }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to generate image');
        }

        if (data.imageUrl) {
          generatedImages.push(data.imageUrl);
        }
      }

      setImages(generatedImages);
    } catch (error) {
      console.error('Error:', error);
      alert(error.message || 'Error generating images');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="container-max">
        <div className="mb-8 animate-slideInDown">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🎨 Image Generator</h1>
          <p className="text-gray-600">Create concept visualizations and diagrams</p>
        </div>

        <div className="card mb-8 animate-slideInUp">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Generate Images</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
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

        {images.length > 0 && (
          <div className="animate-fadeIn">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">📸 Generated Images</h2>
            <div className="grid-auto gap-6">
              {images.map((img, idx) => (
                <div key={idx} className="card overflow-hidden group">
                  <div className="bg-gray-200 h-64 relative overflow-hidden rounded-lg">
                    <Image
                      src={img}
                      alt={`Generated image ${idx + 1}`}
                      fill
                      unoptimized
                      className="object-contain"
                    />
                  </div>

                  <div className="p-4 space-y-3">
                    <h3 className="font-bold text-gray-900">Generated Image {idx + 1}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{prompt}</p>
                    <div className="flex gap-2">
                      <a
                        href={img}
                        download={`generated-image-${idx + 1}.png`}
                        className="btn btn-primary flex-1 text-center"
                      >
                        ⬇️ Download
                      </a>
                      <button className="btn btn-secondary flex-1" type="button">
                        ➕ Variations
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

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