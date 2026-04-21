'use client';

import { useState } from 'react';

export default function TextbookNotes() {
  const [activeTab, setActiveTab] = useState('input');
  const [formData, setFormData] = useState({
    bookContent: '',
    topic: '',
    difficulty: 'intermediate',
  });
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.bookContent.trim()) {
      alert('Please paste content');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/textbook-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        setNotes(data.notes);
        setActiveTab('output');
        
        // Calculate stats
        setStats({
          wordCount: formData.bookContent.split(/\s+/).length,
          characterCount: formData.bookContent.length,
          estimatedReadTime: Math.ceil(formData.bookContent.split(/\s+/).length / 200),
          notesWordCount: data.notes.split(/\s+/).length,
          compression: Math.round((1 - data.notes.split(/\s+/).length / formData.bookContent.split(/\s+/).length) * 100),
        });
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error converting to notes');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="container-max">
        {/* Header */}
        <div className="mb-8 animate-slideInDown">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">📚 Study Notes Converter</h1>
          <p className="text-gray-600">Convert textbook content into organized, concise study notes</p>
        </div>

        {/* Main Content */}
        <div className="grid-2 gap-8">
          {/* Left Column - Input */}
          <div className="space-y-6 animate-slideInLeft">
            {/* Card: Input Form */}
            <div className="card">
              <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center gap-2">
                <span>📖</span> Paste Your Content
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Topic */}
                <div className="input-group">
                  <label className="input-label">🎯 Topic (Optional)</label>
                  <input
                    type="text"
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    placeholder="e.g., Photosynthesis, Ancient Rome, Thermodynamics..."
                    className="input-field"
                  />
                  <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                    <span>💡</span> Helps AI provide better-focused notes
                  </p>
                </div>

                {/* Difficulty Level */}
                <div className="input-group">
                  <label className="input-label">📊 Difficulty Level</label>
                  <div className="flex gap-3">
                    {[
                      { value: 'beginner', label: '🟢 Beginner', desc: 'Simple notes' },
                      { value: 'intermediate', label: '🟡 Intermediate', desc: 'Detailed' },
                      { value: 'advanced', label: '🔴 Advanced', desc: 'Deep dive' },
                    ].map(level => (
                      <label key={level.value} className="flex-1">
                        <input
                          type="radio"
                          name="difficulty"
                          value={level.value}
                          checked={formData.difficulty === level.value}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div className={`p-3 rounded-lg border-2 cursor-pointer transition ${
                          formData.difficulty === level.value
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          <div className="font-semibold text-sm text-gray-900">{level.label}</div>
                          <div className="text-xs text-gray-600">{level.desc}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Content Input */}
                <div className="input-group">
                  <div className="flex items-center justify-between mb-2">
                    <label className="input-label m-0">📝 Textbook Content</label>
                    <span className="text-xs text-gray-500">
                      {formData.bookContent.length} characters
                    </span>
                  </div>
                  <textarea
                    name="bookContent"
                    value={formData.bookContent}
                    onChange={handleChange}
                    placeholder="Paste your textbook paragraph, chapter, or any educational content here..."
                    className="input-textarea"
                    rows="12"
                  />
                </div>

                {/* Quick Tips */}
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg border-l-4 border-blue-500">
                  <p className="text-sm font-semibold text-gray-900 mb-2">💡 Pro Tips:</p>
                  <ul className="text-xs text-gray-700 space-y-1">
                    <li>✓ Paste complete paragraphs for better results</li>
                    <li>✓ Include headings and structure if available</li>
                    <li>✓ Longer content = more detailed notes</li>
                  </ul>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary btn-lg w-full group"
                >
                  {loading ? (
                    <>
                      <span className="inline-block animate-spin mr-2">⏳</span>
                      Converting to Notes...
                    </>
                  ) : (
                    <>
                      <span>✨</span> Convert to Study Notes
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Card: Recent Conversions */}
            {stats && (
              <div className="card bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 animate-slideInUp">
                <h3 className="text-lg font-bold text-gray-900 mb-4">📊 Conversion Stats</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-3 rounded-lg">
                    <div className="text-xs text-gray-600">Original Words</div>
                    <div className="text-2xl font-bold text-gray-900">{stats.wordCount}</div>
                  </div>
                  <div className="bg-white p-3 rounded-lg">
                    <div className="text-xs text-gray-600">Notes Words</div>
                    <div className="text-2xl font-bold text-indigo-600">{stats.notesWordCount}</div>
                  </div>
                  <div className="bg-white p-3 rounded-lg">
                    <div className="text-xs text-gray-600">Compression</div>
                    <div className="text-2xl font-bold text-green-600">{stats.compression}%</div>
                  </div>
                  <div className="bg-white p-3 rounded-lg">
                    <div className="text-xs text-gray-600">Read Time</div>
                    <div className="text-2xl font-bold text-orange-600">{stats.estimatedReadTime}m</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Output */}
          <div className="space-y-6 animate-slideInRight">
            {notes ? (
              <>
                {/* Card: Generated Notes */}
                <div className="card">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                      <span>📝</span> Your Study Notes
                    </h2>
                    <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                      ✓ Ready
                    </span>
                  </div>

                  {formData.topic && (
                    <div className="mb-4 p-3 bg-indigo-50 border-l-4 border-indigo-500 rounded">
                      <div className="text-xs text-indigo-700 font-semibold">Topic:</div>
                      <div className="text-gray-900 font-semibold">{formData.topic}</div>
                    </div>
                  )}

                  <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-lg max-h-96 overflow-y-auto border-2 border-slate-200">
                    <div className="prose prose-sm max-w-none">
                      <p className="whitespace-pre-wrap text-gray-800 leading-relaxed font-medium">
                        {notes}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <button className="btn btn-primary flex items-center justify-center gap-2">
                      <span>📋</span> Copy
                    </button>
                    <button className="btn btn-secondary flex items-center justify-center gap-2">
                      <span>📥</span> Download
                    </button>
                  </div>
                </div>

                {/* Card: Features Included */}
                <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>✨</span> What's Included
                  </h3>
                  <div className="space-y-2">
                    {[
                      { icon: '🔑', text: 'Key concepts highlighted' },
                      { icon: '📖', text: 'Simplified definitions' },
                      { icon: '📐', text: 'Important formulas & equations' },
                      { icon: '💡', text: 'Real-world examples' },
                      { icon: '📌', text: 'Quick summary points' },
                      { icon: '🎯', text: 'Learning objectives' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2 hover:bg-white rounded transition">
                        <span className="text-lg">{item.icon}</span>
                        <span className="text-sm text-gray-700">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card: Next Steps */}
                <div className="card bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>🚀</span> Next Steps
                  </h3>
                  <div className="space-y-2">
                    <button className="w-full text-left p-3 bg-white hover:bg-orange-50 rounded border-2 border-orange-200 transition">
                      <div className="font-semibold text-gray-900">❓ Generate Questions</div>
                      <div className="text-xs text-gray-600">Create practice questions from these notes</div>
                    </button>
                    <button className="w-full text-left p-3 bg-white hover:bg-orange-50 rounded border-2 border-orange-200 transition">
                      <div className="font-semibold text-gray-900">🧠 Create Mind Map</div>
                      <div className="text-xs text-gray-600">Visualize the topic structure</div>
                    </button>
                    <button className="w-full text-left p-3 bg-white hover:bg-orange-50 rounded border-2 border-orange-200 transition">
                      <div className="font-semibold text-gray-900">📚 Convert Another</div>
                      <div className="text-xs text-gray-600">Convert more textbook content</div>
                    </button>
                  </div>
                </div>

                {/* Card: Study Tips */}
                <div className="card bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>🎓</span> Study Tips
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span>✓</span>
                      <span>Review notes daily for better retention</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>✓</span>
                      <span>Create flashcards from key points</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>✓</span>
                      <span>Use for quick revision before exams</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>✓</span>
                      <span>Share with study group for collaboration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>✓</span>
                      <span>Combine with mind maps for visual learning</span>
                    </li>
                  </ul>
                </div>
              </>
            ) : (
              <>
                {/* Empty State */}
                <div className="card h-full flex flex-col items-center justify-center text-center py-12 bg-gradient-to-br from-slate-50 to-slate-100">
                  <div className="text-7xl mb-4 animate-bounce-slow">📚</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">No Notes Yet</h3>
                  <p className="text-gray-600 mb-6 max-w-xs">
                    Paste your textbook content on the left and click "Convert to Study Notes" to get started!
                  </p>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex items-center justify-center gap-2">
                      <span>📖</span> Paste textbook content
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <span>⚙️</span> Choose difficulty level
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <span>✨</span> Get organized notes
                    </div>
                  </div>
                </div>

                {/* Card: Example Topics */}
                <div className="card bg-gradient-to-br from-indigo-50 to-blue-50 border-2 border-indigo-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">📌 Try With These</h3>
                  <div className="space-y-2">
                    {[
                      'Photosynthesis process',
                      'World War II history',
                      'Calculus concepts',
                      'DNA structure',
                      'Economic systems',
                    ].map((topic, idx) => (
                      <button
                        key={idx}
                        onClick={() => setFormData(prev => ({ ...prev, topic }))}
                        className="w-full text-left p-3 bg-white hover:bg-indigo-50 rounded border-2 border-indigo-200 hover:border-indigo-400 transition font-semibold text-gray-900"
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Card: Features */}
                <div className="card bg-gradient-to-br from-cyan-50 to-teal-50 border-2 border-cyan-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">⚡ Platform Features</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-center gap-2">
                      <span>🤖</span> AI-Powered extraction
                    </li>
                    <li className="flex items-center gap-2">
                      <span>🎯</span> Context-aware summarization
                    </li>
                    <li className="flex items-center gap-2">
                      <span>⚡</span> Lightning-fast processing
                    </li>
                    <li className="flex items-center gap-2">
                      <span>📊</span> Smart formatting
                    </li>
                    <li className="flex items-center gap-2">
                      <span>🔄</span> Unlimited conversions
                    </li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}