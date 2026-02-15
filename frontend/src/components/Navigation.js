import React from 'react';
import '../styles/Navigation.css';

const Navigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'form', label: '📋 Form Interface', icon: 'form' },
    { id: 'chat', label: '💬 Chat Interface', icon: 'chat' },
    { id: 'search', label: '🔍 Search HCPs', icon: 'search' },
    { id: 'interactions', label: '📝 Interactions', icon: 'list' },
    { id: 'reports', label: '📊 Reports', icon: 'report' },
  ];

  return (
    <nav className="navigation">
      <div className="nav-brand">
        <h1>🏥 HCP CRM</h1>
        <p>AI-Powered Healthcare Professional Management</p>
      </div>

      <div className="nav-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="nav-info">
        <p className="tech-stack">
          Powered by LangGraph + Groq AI
        </p>
      </div>
    </nav>
  );
};

export default Navigation;
