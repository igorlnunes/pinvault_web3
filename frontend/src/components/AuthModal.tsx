import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface Props {
    onClose: () => void;
    onToast: (msg: string, type: 'success' | 'error' | 'loading') => void;
}

export function AuthModal({ onClose, onToast }: Props) {
    const { signIn, signUp } = useAuth();
    const [mode, setMode] = useState<'signin' | 'signup'>('signin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) return;
        setLoading(true);
        const action = mode === 'signin' ? signIn : signUp;
        const { error } = await action(email, password);
        setLoading(false);
        if (error) {
            onToast(`❌ ${error.message}`, 'error');
        } else {
            onToast(
                mode === 'signup' ? '✅ Account created! Check your email.' : '✅ Signed in!',
                'success'
            );
            if (mode === 'signin') onClose();
        }
    };

    return (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Authentication">
            <div className="modal-box glass-card">
                <button className="modal-close" onClick={onClose} aria-label="Close modal">✕</button>

                <div className="modal-logo" aria-hidden="true">🔐</div>
                <h2 className="modal-title">
                    {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
                </h2>

                <div className="modal-tabs">
                    <button
                        className={`tab-btn${mode === 'signin' ? ' active' : ''}`}
                        onClick={() => setMode('signin')}
                    >
                        Sign In
                    </button>
                    <button
                        className={`tab-btn${mode === 'signup' ? ' active' : ''}`}
                        onClick={() => setMode('signup')}
                    >
                        Sign Up
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <label className="form-label" htmlFor="auth-email">Email</label>
                    <input
                        id="auth-email"
                        type="email"
                        className="form-input"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                    />

                    <label className="form-label" htmlFor="auth-password">Password</label>
                    <input
                        id="auth-password"
                        type="password"
                        className="form-input"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    />

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={loading}
                        aria-busy={loading}
                    >
                        {loading ? <span className="spinner" aria-hidden="true" /> : null}
                        {loading ? 'Please wait…' : mode === 'signin' ? 'Sign In' : 'Create Account'}
                    </button>
                </form>
            </div>
        </div>
    );
}
