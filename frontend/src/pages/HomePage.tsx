import { ConnectWalletButton } from '../components/ConnectWalletButton';

interface Props {
    onSignIn: () => void;
}

export function HomePage({ onSignIn }: Props) {
    return (
        <main className="home-page">
            <div className="hero glass-card">
                <div className="hero-badge">🔐 Web3 · IPFS · Blockchain</div>
                <h1 className="hero-title">
                    Seal Your Documents<br />
                    <span className="gradient-text">Forever on Chain</span>
                </h1>
                <p className="hero-subtitle">
                    Upload any document to IPFS, register its hash immutably on the
                    Ethereum Sepolia blockchain, and access a permanent audit trail — all
                    in one click.
                </p>
                <div className="hero-cta">
                    <ConnectWalletButton />
                    <button className="btn-outline" onClick={onSignIn} aria-label="Sign in to your account">
                        Sign In / Register
                    </button>
                </div>

                <div className="hero-steps">
                    {[
                        { icon: '📤', label: 'Upload File', desc: 'Choose any document' },
                        { icon: '🌐', label: 'Pin to IPFS', desc: 'Stored on Pinata' },
                        { icon: '⛓️', label: 'On-Chain Proof', desc: 'Ethereum Sepolia' },
                        { icon: '✅', label: 'Permanent Record', desc: 'Immutable forever' },
                    ].map((step, i) => (
                        <div key={i} className="step-item">
                            <span className="step-icon" aria-hidden="true">{step.icon}</span>
                            <strong>{step.label}</strong>
                            <span>{step.desc}</span>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
