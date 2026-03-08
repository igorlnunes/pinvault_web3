import { useState } from 'react';
import { ConnectWalletButton } from './ConnectWalletButton';
import { AuthModal } from './AuthModal';
import { useAuth } from '../context/AuthContext';

interface Props {
    onToast: (msg: string, type: 'success' | 'error' | 'loading') => void;
}

export function Header({ onToast }: Props) {
    const { user, signOut } = useAuth();
    const [showAuth, setShowAuth] = useState(false);

    return (
        <>
            <header className="header glass-card">
                <div className="header-brand">
                    <span className="header-logo" aria-hidden="true">🔏</span>
                    <span className="header-title">DocVault</span>
                    <span className="header-badge">Web3</span>
                </div>

                <nav className="header-nav">
                    <ConnectWalletButton />
                    {user ? (
                        <div className="user-pill">
                            <span className="user-email">{user.email?.split('@')[0]}</span>
                            <button
                                className="btn-ghost btn-sm"
                                onClick={signOut}
                                aria-label="Sign out"
                            >
                                Sign Out
                            </button>
                        </div>
                    ) : (
                        <button
                            className="btn-outline btn-sm"
                            onClick={() => setShowAuth(true)}
                            aria-label="Sign in to account"
                        >
                            Sign In
                        </button>
                    )}
                </nav>
            </header>

            {showAuth && (
                <AuthModal
                    onClose={() => setShowAuth(false)}
                    onToast={onToast}
                />
            )}
        </>
    );
}
