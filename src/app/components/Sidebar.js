'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  const features = [
    { name: 'Chat', path: '/chat', icon: '💬' },
    { name: 'Questions', path: '/pyq', icon: '❓' },
    { name: 'Mistakes', path: '/mistakes', icon: '🔍' },
    { name: 'MindMap', path: '/mindmap', icon: '🧠' },
    { name: 'Notes', path: '/textbook', icon: '📚' },
    { name: 'Homework', path: '/homework', icon: '✏️' },
    { name: 'Images', path: '/image-gen', icon: '🎨' },
  ];

  return (
    <aside
      className={`sidebar animate-slideInLeft ${isOpen ? 'sidebar-open' : 'sidebar-closed'}`}
    >
      <div className="sidebar-header">
        <div className="sidebar-brand">
          {isOpen && (
            <>
              <span>🌟</span>
              <span>Clara</span>
            </>
          )}
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white hover:bg-white/10 p-2 rounded-lg transition"
          title={isOpen ? 'Collapse' : 'Expand'}
        >
          {isOpen ? '◀' : '▶'}
        </button>
      </div>

      <nav className="sidebar-nav">
        {!isOpen && (
          <div className="text-center text-white/60 text-xs font-semibold py-4">
            🏠
          </div>
        )}

        {isOpen && (
          <div className="nav-section-title">Main</div>
        )}

        <Link
          href="/"
          className="nav-link hover:nav-link-active"
          title="Home"
        >
          <span className="nav-icon">🏠</span>
          {isOpen && <span>Home</span>}
        </Link>

        {isOpen && (
          <div className="nav-section-title mt-4">Features</div>
        )}

        {features.map((feature) => (
          <Link
            key={feature.path}
            href={feature.path}
            className="nav-link hover:nav-link-active"
            title={feature.name}
          >
            <span className="nav-icon">{feature.icon}</span>
            {isOpen && <span>{feature.name}</span>}
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-4 left-0 right-0 text-center">
        {isOpen && (
          <div className="text-white/60 text-xs">
            <p>⚡ Powered by</p>
            <p className="font-semibold">LangChain + Groq</p>
          </div>
        )}
      </div>
    </aside>
  );
}