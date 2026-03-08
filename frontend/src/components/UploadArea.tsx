import React, { useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useDocumentVault } from '../hooks/useDocumentVault';
import { useDocuments } from '../hooks/useDocuments';
import { uploadToPinata } from '../lib/pinata';
import { useAccount } from 'wagmi';
import { useWaitForTransactionReceipt } from 'wagmi';

interface Props {
    onToast: (msg: string, type: 'success' | 'error' | 'loading') => void;
}

const ALLOWED_TYPES = [
    'application/pdf',
    'image/png',
    'image/jpeg',
    'text/plain',
    'application/json',
];

export function UploadArea({ onToast }: Props) {
    const { user } = useAuth();
    const { isConnected } = useAccount();
    const { storeDocument } = useDocumentVault();
    const { addDocument, fetchDocuments } = useDocuments();

    const [file, setFile] = useState<File | null>(null);
    const [dragging, setDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [txHash, setTxHash] = useState<`0x${string}` | undefined>(undefined);

    const { isLoading: isConfirming } = useWaitForTransactionReceipt({ hash: txHash });

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragging(false);
        const dropped = e.dataTransfer.files[0];
        if (dropped) setFile(dropped);
    }, []);

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) setFile(e.target.files[0]);
    };

    const handleDeposit = async () => {
        if (!file) return;
        if (!isConnected) { onToast('Connect your wallet first.', 'error'); return; }
        if (!user) { onToast('Sign in first.', 'error'); return; }

        setUploading(true);
        onToast('Uploading to IPFS…', 'loading');

        try {
            // Step 1: Upload to IPFS
            const cid = await uploadToPinata(file);
            onToast(`IPFS upload done! CID: ${cid.slice(0, 12)}…`, 'loading');

            // Step 2: Store on blockchain
            onToast('Waiting for wallet signature…', 'loading');
            const hash = await storeDocument(cid);
            setTxHash(hash);
            onToast('Transaction submitted! Waiting for confirmation…', 'loading');

            // Step 3: Save metadata to Supabase after tx is mined
            await addDocument({
                filename: file.name,
                ipfs_cid: cid,
                transaction_hash: hash,
            });

            onToast('✅ Document vault sealed successfully!', 'success');
            setFile(null);
            await fetchDocuments();
        } catch (err) {
            const msg = err instanceof Error ? err.message : 'Unknown error';
            onToast(`❌ Error: ${msg}`, 'error');
        } finally {
            setUploading(false);
        }
    };

    const busy = uploading || isConfirming;

    return (
        <div className="upload-card glass-card">
            <h2 className="upload-title">
                <span className="icon">🔒</span> Seal a Document
            </h2>
            <p className="upload-subtitle">
                Upload a file to seal it on IPFS + Blockchain permanently.
            </p>

            <div
                className={`drop-zone${dragging ? ' dragging' : ''}${file ? ' has-file' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-input')?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && document.getElementById('file-input')?.click()}
                aria-label="File drop zone"
            >
                <input
                    id="file-input"
                    type="file"
                    accept={ALLOWED_TYPES.join(',')}
                    style={{ display: 'none' }}
                    onChange={handleFileInput}
                />
                {file ? (
                    <div className="file-info">
                        <span className="file-icon">📄</span>
                        <span className="file-name">{file.name}</span>
                        <span className="file-size">{(file.size / 1024).toFixed(1)} KB</span>
                    </div>
                ) : (
                    <div className="drop-placeholder">
                        <span className="drop-icon">⬆️</span>
                        <p>Drag &amp; drop or <strong>browse</strong></p>
                        <p className="drop-hint">PDF, PNG, JPG, TXT, JSON</p>
                    </div>
                )}
            </div>

            <button
                className="btn-primary"
                onClick={handleDeposit}
                disabled={!file || busy}
                aria-busy={busy}
            >
                {busy ? (
                    <span className="spinner" aria-hidden="true" />
                ) : null}
                {busy ? 'Processing…' : '🔐 Seal Document'}
            </button>
        </div>
    );
}
