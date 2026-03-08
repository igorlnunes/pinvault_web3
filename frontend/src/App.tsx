import { useState } from 'react';
import { WagmiProvider } from 'wagmi';
import { QueryClientProvider } from '@tanstack/react-query';
import { wagmiConfig, queryClient } from './lib/wagmiConfig';
import { AuthProvider } from './context/AuthContext';
import { Header } from './components/Header';
import { Toast, useToast } from './components/Toast';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { useAccount } from 'wagmi';

type Page = 'home' | 'dashboard';

function AppInner() {
  const [page, setPage] = useState<Page>('home');
  const [showAuth, setShowAuth] = useState(false);
  const { toasts, addToast, removeToast } = useToast();
  const { isConnected } = useAccount();

  const handleToast = (msg: string, type: 'success' | 'error' | 'loading') => {
    addToast(msg, type);
  };

  return (
    <div className="app">
      <Header onToast={handleToast} />

      <div className="app-body">
        {/* Nav Tabs */}
        <div className="nav-tabs" role="tablist">
          <button
            role="tab"
            aria-selected={page === 'home'}
            className={`nav-tab${page === 'home' ? ' active' : ''}`}
            onClick={() => setPage('home')}
          >
            🏠 Home
          </button>
          <button
            role="tab"
            aria-selected={page === 'dashboard'}
            className={`nav-tab${page === 'dashboard' ? ' active' : ''}`}
            onClick={() => setPage('dashboard')}
          >
            📂 My Vault
            {isConnected && (
              <span
                style={{
                  display: 'inline-block',
                  width: 7, height: 7,
                  borderRadius: '50%',
                  background: '#10b981',
                  marginLeft: 6,
                  verticalAlign: 'middle',
                }}
              />
            )}
          </button>
        </div>

        {page === 'home' ? (
          <HomePage onSignIn={() => setShowAuth(true)} />
        ) : (
          <DashboardPage onToast={handleToast} onSignIn={() => setShowAuth(true)} />
        )}
      </div>

      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onToast={handleToast}
        />
      )}

      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

export default function App() {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <AppInner />
        </AuthProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
