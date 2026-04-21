'use client';

import { useState } from 'react';

export default function MindMapGenerator() {
  const [topic, setTopic] = useState('');
  const [mindmap, setMindmap] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!topic.trim()) {
      alert('Please enter a topic');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/mindmap-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });

      const data = await response.json();
      if (data.success) {
        setMindmap(data.mindmap);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error generating mind map');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="container-max">
        {/* Header */}
        <div className="mb-8 animate-slideInDown">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🧠 Mind Map Generator</h1>
          <p className="text-gray-600">Visualize complex topics in hierarchical structures</p>
        </div>

        {/* Input Section */}
        <div className="card mb-8 animate-slideInUp">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Create Your Mind Map</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="input-group">
              <label className="input-label">🎯 Topic</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Photosynthesis, Evolution, Calculus..."
                className="input-field"
              />
              <p className="text-sm text-gray-500 mt-2">
                💡 Tip: More specific topics generate better mind maps
              </p>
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
                <>🌳 Generate Mind Map</>
              )}
            </button>
          </form>
        </div>

        {/* Output */}
        {mindmap ? (
          <div className="grid-2 gap-6 animate-fadeIn">
            {/* Mind Map Display */}
            <div className="card col-span-1 lg:col-span-1">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">📊 Your Mind Map</h2>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-lg max-h-96 overflow-y-auto border-2 border-indigo-200">
                <pre className="text-sm font-mono text-gray-800 whitespace-pre-wrap break-words">
                  {mindmap}
                </pre>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="btn btn-primary flex-1">📋 Copy</button>
                <button className="btn btn-secondary flex-1">⬇️ Export</button>
              </div>
            </div>

            {/* Tips */}
            <div className="space-y-4">
              <div className="card bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200">
                <h3 className="text-xl font-bold mb-4 text-gray-900">💡 How to Use</h3>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <span>1️⃣</span>
                    <div>
                      <strong className="text-gray-900">Understand Structure</strong>
                      <p className="text-sm text-gray-600">Main topic with branches and sub-branches</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span>2️⃣</span>
                    <div>
                      <strong className="text-gray-900">Visualize Concepts</strong>
                      <p className="text-sm text-gray-600">See relationships between ideas</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span>3️⃣</span>
                    <div>
                      <strong className="text-gray-900">Better Retention</strong>
                      <p className="text-sm text-gray-600">Remember topics longer with visual learning</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200">
                <h3 className="text-xl font-bold mb-4 text-gray-900">🎓 Study Tips</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>✓ Draw your own version for better learning</li>
                  <li>✓ Add colors to different branches</li>
                  <li>✓ Create practice questions from branches</li>
                  <li>✓ Use as revision notes</li>
                </ul>
              </div>

              <button className="btn btn-primary btn-lg w-full">
                ❓ Generate Questions from This
              </button>
            </div>
          </div>
        ) : (
          <div className="card text-center animate-fadeIn">
            <div className="text-6xl mb-4">🧠</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Mind Map Yet</h3>
            <p className="text-gray-600">Enter a topic above to generate a beautiful mind map</p>
          </div>
        )}
      </div>
    </div>
  );
}