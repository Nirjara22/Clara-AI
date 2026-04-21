'use client';

import { useState } from 'react';

export default function HomeworkHelp() {
  const [formData, setFormData] = useState({
    question: '',
    subject: 'Mathematics',
  });
  const [help, setHelp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.question.trim()) {
      alert('Please enter a question');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/homework-help', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        setHelp(data.help);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error getting help');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="container-max">
        {/* Header */}
        <div className="mb-8 animate-slideInDown">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">✏️ Homework Help</h1>
          <p className="text-gray-600">Get step-by-step solutions and explanations</p>
        </div>

        {/* Input Section */}
        <div className="card mb-8 animate-slideInUp">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Ask Your Question</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Subject */}
            <div className="input-group">
              <label className="input-label">📚 Subject</label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="input-select"
              >
                <option>Mathematics</option>
                <option>Physics</option>
                <option>Chemistry</option>
                <option>Biology</option>
                <option>History</option>
                <option>English</option>
                <option>Economics</option>
                <option>Computer Science</option>
              </select>
            </div>

            {/* Question */}
            <div className="input-group">
              <label className="input-label">❓ Your Question</label>
              <textarea
                name="question"
                value={formData.question}
                onChange={handleChange}
                placeholder="Ask your homework question here..."
                className="input-textarea"
                rows="8"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg"
            >
              {loading ? (
                <>
                  <span className="inline-block animate-spin">⏳</span> Solving...
                </>
              ) : (
                <>🔬 Get Solution</>
              )}
            </button>
          </form>
        </div>

        {/* Solution */}
        {help && (
          <div className="grid-2 gap-6 animate-fadeIn">
            {/* Solution Steps */}
            <div className="card col-span-1 lg:col-span-1">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">📖 Step-by-Step Solution</h2>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-lg max-h-96 overflow-y-auto border-2 border-green-200">
                <div className="prose prose-sm max-w-none">
                  <p className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                    {help}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="btn btn-primary flex-1">📋 Copy</button>
                <button className="btn btn-secondary flex-1">📥 Save</button>
              </div>
            </div>

            {/* Learning Resources */}
            <div className="space-y-4">
              <div className="card bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
                <h3 className="text-xl font-bold mb-4 text-gray-900">📚 Related Resources</h3>
                <div className="space-y-2">
                  <button className="w-full text-left p-3 bg-white rounded border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition">
                    <div className="font-semibold text-gray-900">📖 Theory & Concepts</div>
                    <div className="text-sm text-gray-600">Learn the fundamentals</div>
                  </button>
                  <button className="w-full text-left p-3 bg-white rounded border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition">
                    <div className="font-semibold text-gray-900">❓ Similar Problems</div>
                    <div className="text-sm text-gray-600">Practice more questions</div>
                  </button>
                  <button className="w-full text-left p-3 bg-white rounded border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 transition">
                    <div className="font-semibold text-gray-900">🧠 Mind Map</div>
                    <div className="text-sm text-gray-600">Visualize the topic</div>
                  </button>
                </div>
              </div>

              <div className="card bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200">
                <h3 className="text-xl font-bold mb-4 text-gray-900">💡 Pro Tips</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>✓ Read the solution carefully</li>
                  <li>✓ Try solving it yourself after</li>
                  <li>✓ Understand the concept, not just the answer</li>
                  <li>✓ Practice similar problems</li>
                </ul>
              </div>

              <div className="card bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
                <h3 className="text-xl font-bold mb-4 text-gray-900">🎓 Next Steps</h3>
                <button className="btn btn-primary btn-lg w-full">
                  ❓ Ask Another Question
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}