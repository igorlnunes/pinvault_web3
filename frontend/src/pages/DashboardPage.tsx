import { UploadArea } from '../components/UploadArea';
import { DocumentList } from '../components/DocumentList';
import { useDocuments } from '../hooks/useDocuments';
import { useAuth } from '../context/AuthContext';
import { useAccount } from 'wagmi';

interface Props {
    onToast: (msg: string, type: 'success' | 'error' | 'loading') => void;
    onSignIn: () => void;
}

export function DashboardPage({ onToast, onSignIn }: Props) {
    const { user } = useAuth();
    const { isConnected } = useAccount();
    const { documents, loading, error } = useDocuments();

    if (!isConnected) {
        return (
            <main className="dashboard-page">
                <div className="gate-card glass-card">
                    <span className="gate-icon" aria-hidden="true">🦊</span>
                    <h2>Connect Your Wallet</h2>
                    <p>You need to connect a Web3 wallet (e.g. MetaMask) to use the vault.</p>
                </div>
            </main>
        );
    }

    if (!user) {
        return (
            <main className="dashboard-page">
                <div className="gate-card glass-card">
                    <span className="gate-icon" aria-hidden="true">🔑</span>
                    <h2>Sign In Required</h2>
                    <p>Please sign in to access your secure document vault.</p>
                    <button className="btn-primary" onClick={onSignIn}>
                        Sign In / Register
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="dashboard-page">
            <div className="dashboard-grid">
                <UploadArea onToast={onToast} />
                <DocumentList documents={documents} loading={loading} error={error} />
            </div>
        </main>
    );
}
