'use client';

import { useState } from 'react';

export default function MistakeAnalyzer() {
  const [formData, setFormData] = useState({
    topic: '',
    submittedAnswer: '',
    correctAnswer: '',
  });
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.topic || !formData.submittedAnswer || !formData.correctAnswer) {
      alert('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/mistake-analyzer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        setAnalysis(data.analysis);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error analyzing mistake');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="container-max">
        {/* Header */}
        <div className="mb-8 animate-slideInDown">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🔍 Mistake Analyzer</h1>
          <p className="text-gray-600">Learn from your mistakes with detailed AI analysis</p>
        </div>

        {/* Input Section */}
        <div className="card mb-8 animate-slideInUp">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Analyze Your Mistake</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Topic */}
            <div className="input-group">
              <label className="input-label">📚 Topic</label>
              <input
                type="text"
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                placeholder="e.g., Photosynthesis, Calculus..."
                className="input-field"
              />
            </div>

            {/* Comparison Grid */}
            <div className="grid-2 gap-6">
              {/* Your Answer */}
              <div className="input-group">
                <label className="input-label">❌ Your Answer</label>
                <textarea
                  name="submittedAnswer"
                  value={formData.submittedAnswer}
                  onChange={handleChange}
                  placeholder="What did you answer?"
                  className="input-textarea"
                  rows="5"
                />
              </div>

              {/* Correct Answer */}
              <div className="input-group">
                <label className="input-label">✅ Correct Answer</label>
                <textarea
                  name="correctAnswer"
                  value={formData.correctAnswer}
                  onChange={handleChange}
                  placeholder="What is the correct answer?"
                  className="input-textarea"
                  rows="5"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg"
            >
              {loading ? (
                <>
                  <span className="inline-block animate-spin">⏳</span> Analyzing...
                </>
              ) : (
                <>🔬 Analyze Mistake</>
              )}
            </button>
          </form>
        </div>

        {/* Analysis Result */}
        {analysis && (
          <div className="grid-2 gap-6 animate-fadeIn">
            {/* Analysis */}
            <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">📊 Detailed Analysis</h2>
              <div className="bg-white p-6 rounded-lg max-h-96 overflow-y-auto">
                <p className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                  {analysis}
                </p>
              </div>
            </div>

            {/* Learning Tips */}
            <div className="space-y-4">
              <div className="card bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
                <h3 className="text-xl font-bold mb-4 text-gray-900">💡 Learning Tips</h3>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <span className="text-2xl">📖</span>
                    <div>
                      <strong className="text-gray-900">Review Concepts</strong>
                      <p className="text-sm text-gray-600">Go back and study the fundamental concepts</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-2xl">✏️</span>
                    <div>
                      <strong className="text-gray-900">Practice More</strong>
                      <p className="text-sm text-gray-600">Try similar problems to reinforce learning</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-2xl">🔁</span>
                    <div>
                      <strong className="text-gray-900">Test Again</strong>
                      <p className="text-sm text-gray-600">Retake the question after studying</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
                <h3 className="text-xl font-bold mb-4 text-gray-900">🎯 Next Steps</h3>
                <div className="space-y-2">
                  <button className="btn btn-primary btn-lg">
                    📚 View Related Topics
                  </button>
                  <button className="btn btn-secondary btn-lg">
                    ❓ Generate More Questions
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}