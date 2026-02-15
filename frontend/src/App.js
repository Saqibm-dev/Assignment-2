import React, { useState } from 'react';
import { Provider } from 'react-redux';
import store from './store/store';
import Navigation from './components/Navigation';
import FormInterface from './components/FormInterface';
import ChatInterface from './components/ChatInterface';
import HCPSearch from './components/HCPSearch';
import InteractionList from './components/InteractionList';
import ReportViewer from './components/ReportViewer';
import './styles/App.css';

function App() {
  const [activeTab, setActiveTab] = useState('form');

  const renderContent = () => {
    switch (activeTab) {
      case 'form':
        return <FormInterface />;
      case 'chat':
        return <ChatInterface />;
      case 'search':
        return <HCPSearch />;
      case 'interactions':
        return <InteractionList />;
      case 'reports':
        return <ReportViewer />;
      default:
        return <FormInterface />;
    }
  };

  return (
    <Provider store={store}>
      <div className="app">
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="app-content">
          {renderContent()}
        </main>
        <footer className="app-footer">
          <p>AI-First CRM HCP Module • Powered by LangGraph & Groq</p>
        </footer>
      </div>
    </Provider>
  );
}

export default App;
