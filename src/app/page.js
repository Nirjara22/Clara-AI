'use client';

import Link from 'next/link';

export default function Home() {
  const features = [
    {
      icon: '💬',
      title: 'Chat with PDFs',
      description: 'Ask questions from your Google Drive PDFs with AI understanding',
      path: '/chat',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: '❓',
      title: 'Generate Questions',
      description: 'Create PYQ and exam questions from any material',
      path: '/pyq',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: '🎨',
      title: 'Generate Images',
      description: 'Create concept visualizations and diagrams',
      path: '/image-gen',
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: '🔍',
      title: 'Mistake Analyzer',
      description: 'Learn from your mistakes with detailed analysis',
      path: '/mistakes',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: '🧠',
      title: 'Mind Maps',
      description: 'Visualize complex topics as interactive mind maps',
      path: '/mindmap',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: '✏️',
      title: 'Homework Help',
      description: 'Get step-by-step help with your homework',
      path: '/homework',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: '📚',
      title: 'Study Notes',
      description: 'Convert textbook content into organized study notes',
      path: '/textbook',
      color: 'from-indigo-500 to-indigo-600'
    },
  ];

  return (
    <div className="page-container">
      <div className="container-max">
        {/* Hero Section */}
        <div className="hero-section">
          <h1 className="hero-title">🌟 Clara AI </h1>
          <p className="hero-subtitle">By Medhavatika Edlabs</p>
          <p className="hero-description">
            Your Personal AI Education Assistant Powered by Advanced Language Models
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid-auto mb-12">
          {features.map((feature, idx) => (
            <Link key={idx} href={feature.path}>
              <div className="card-feature group">
                <div className={`text-5xl group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="card-title">{feature.title}</h3>
                <p className="card-description">{feature.description}</p>
                <div className={`mt-auto h-1 w-12 bg-gradient-to-r ${feature.color} rounded-full group-hover:w-full transition-all duration-300`}></div>
              </div>
            </Link>
          ))}
        </div>

        {/* Features Showcase */}
        <div className="card bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">⚡ Platform Features</h2>
          <div className="grid-2">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🚀</span>
                <div>
                  <h4 className="font-bold text-gray-900">Advanced RAG</h4>
                  <p className="text-sm text-gray-600">Retrieval-Augmented Generation with LangChain</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🔗</span>
                <div>
                  <h4 className="font-bold text-gray-900">Google Drive Sync</h4>
                  <p className="text-sm text-gray-600">Direct integration with your PDF files</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🤖</span>
                <div>
                  <h4 className="font-bold text-gray-900">Groq AI</h4>
                  <p className="text-sm text-gray-600">Lightning-fast language model inference</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🧩</span>
                <div>
                  <h4 className="font-bold text-gray-900">7 AI Tools</h4>
                  <p className="text-sm text-gray-600">Everything for better learning</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚙️</span>
                <div>
                  <h4 className="font-bold text-gray-900">Semantic Search</h4>
                  <p className="text-sm text-gray-600">Intelligent document retrieval</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">✨</span>
                <div>
                  <h4 className="font-bold text-gray-900">Modern UI</h4>
                  <p className="text-sm text-gray-600">Beautiful and responsive design</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}