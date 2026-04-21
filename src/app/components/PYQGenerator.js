'use client';

import { useState } from 'react';

export default function PYQGenerator() {
  const [formData, setFormData] = useState({
    topic: '',
    examType: 'IIT-JEE',
    numberOfQuestions: 5,
  });
  const [questions, setQuestions] = useState('');
  const [loading, setLoading] = useState(false);
  const [pdfUsed, setPdfUsed] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'numberOfQuestions' ? parseInt(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.topic.trim()) {
      alert('Please enter a topic');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/pyq-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        setQuestions(data.questions);
        setPdfUsed(data.pdfUsed);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error generating questions');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="container-max">
        {/* Header */}
        <div className="mb-8 animate-slideInDown">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">❓ Generate Questions</h1>
          <p className="text-gray-600">Create PYQ and exam questions from any topic or material</p>
        </div>

        <div className="grid-2 gap-6">
          {/* Form Section */}
          <div className="card animate-slideInLeft">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Question Settings</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Topic Input */}
              <div className="input-group">
                <label className="input-label">📚 Topic</label>
                <input
                  type="text"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  placeholder="e.g., Quantum Mechanics, Photosynthesis..."
                  className="input-field"
                />
              </div>

              {/* Exam Type */}
              <div className="input-group">
                <label className="input-label">🎓 Exam Type</label>
                <select
                  name="examType"
                  value={formData.examType}
                  onChange={handleChange}
                  className="input-select"
                >
                  <option>IIT-JEE</option>
                  <option>NEET</option>
                  <option>CBSE</option>
                  <option>ICSE</option>
                  <option>JEE Main</option>
                  <option>JEE Advanced</option>
                  <option>General</option>
                </select>
              </div>

              {/* Number of Questions */}
              <div className="input-group">
                <label className="input-label">🔢 Number of Questions</label>
                <input
                  type="number"
                  name="numberOfQuestions"
                  value={formData.numberOfQuestions}
                  onChange={handleChange}
                  min="1"
                  max="50"
                  className="input-field"
                />
              </div>

              {/* Submit Button */}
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
                  <>✨ Generate Questions</>
                )}
              </button>
            </form>

            {/* Quick Stats */}
            <div className="mt-8 p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
              <h3 className="font-semibold text-gray-900 mb-3">📊 Quick Info</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div>✓ Generates {formData.numberOfQuestions} questions</div>
                <div>✓ Format: {formData.examType}</div>
                <div>✓ Includes answer key</div>
                <div>✓ AI-powered generation</div>
              </div>
            </div>
          </div>

          {/* Output Section */}
          <div className="animate-slideInRight">
            {questions ? (
              <div className="card">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">Generated Questions</h2>

                {pdfUsed && (
                  <div className="alert alert-info mb-4">
                    <span>📄</span>
                    <div>
                      <strong>Source:</strong> {pdfUsed}
                    </div>
                  </div>
                )}

                <div className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200 max-h-96 overflow-y-auto">
                  <div className="prose prose-sm max-w-none">
                    <p className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                      {questions}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button className="btn btn-primary flex-1">
                    📋 Copy
                  </button>
                  <button className="btn btn-secondary flex-1">
                    ⬇️ Download
                  </button>
                  <button className="btn btn-outline flex-1">
                    🔄 Regenerate
                  </button>
                </div>
              </div>
            ) : (
              <div className="card h-full flex flex-col items-center justify-center text-center">
                <div className="text-6xl mb-4">❓</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No Questions Yet</h3>
                <p className="text-gray-600 mb-6">
                  Fill in the form and click "Generate Questions" to create custom exam questions
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div>🎯 Custom difficulty levels</div>
                  <div>📚 Based on your materials</div>
                  <div>✓ Ready-to-use format</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}