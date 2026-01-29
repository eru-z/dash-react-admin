import { useState } from 'react';

import { Sidebar, Page } from './components/Sidebar';

import { Dashboard } from './pages/Dashboard';
import { Analytics } from './pages/Analytics';
import { Projects } from './pages/Projects';
import { Team } from './pages/Team';
import Messages from './pages/Messages'; // ✅ FIX HERE
import { Settings } from './pages/Settings';

export function App() {
  const [page, setPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (page) {
      case 'analytics':
        return <Analytics />;
      case 'projects':
        return <Projects />;
      case 'team':
        return <Team />;
      case 'messages':
        return <Messages />; // ✅ works now
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="mesh-gradient min-h-screen text-white">
      <Sidebar activePage={page} onChange={setPage} />

      <main className="ml-64 p-6">
        {renderPage()}
      </main>
    </div>
  );
}
