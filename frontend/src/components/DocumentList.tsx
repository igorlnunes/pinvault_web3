import type { DocumentRecord } from '../hooks/useDocuments';

interface Props {
    documents: DocumentRecord[];
    loading: boolean;
    error: string | null;
}

const IPFS_GATEWAY = 'https://gateway.pinata.cloud/ipfs/';
const ETHERSCAN_BASE = 'https://sepolia.etherscan.io/tx/';

function truncate(str: string, len = 16) {
    if (str.length <= len) return str;
    return `${str.slice(0, len / 2)}…${str.slice(-len / 2)}`;
}

function formatDate(iso: string) {
    return new Date(iso).toLocaleString();
}

export function DocumentList({ documents, loading, error }: Props) {
    if (loading) {
        return (
            <div className="doc-list-state">
                <span className="spinner large" aria-label="Loading documents" />
                <p>Loading your documents…</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="doc-list-state error">
                <p>⚠️ {error}</p>
            </div>
        );
    }

    if (documents.length === 0) {
        return (
            <div className="doc-list-empty">
                <span className="empty-icon" aria-hidden="true">📂</span>
                <p>No documents sealed yet.</p>
                <p className="doc-hint">Upload a file above to get started.</p>
            </div>
        );
    }

    return (
        <div className="doc-list">
            <h2 className="doc-list-title">Your Sealed Documents</h2>
            <div className="doc-grid">
                {documents.map((doc) => (
                    <article key={doc.id} className="doc-card glass-card">
                        <div className="doc-card-header">
                            <span className="doc-icon" aria-hidden="true">📄</span>
                            <span className="doc-filename" title={doc.filename}>{doc.filename}</span>
                        </div>

                        <div className="doc-meta">
                            <div className="doc-meta-row">
                                <span className="doc-label">IPFS CID</span>
                                <a
                                    href={`${IPFS_GATEWAY}${doc.ipfs_cid}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="doc-link"
                                    title={doc.ipfs_cid}
                                >
                                    {truncate(doc.ipfs_cid, 20)}
                                </a>
                            </div>
                            <div className="doc-meta-row">
                                <span className="doc-label">TX Hash</span>
                                <a
                                    href={`${ETHERSCAN_BASE}${doc.transaction_hash}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="doc-link"
                                    title={doc.transaction_hash}
                                >
                                    {truncate(doc.transaction_hash, 20)}
                                </a>
                            </div>
                            <div className="doc-meta-row">
                                <span className="doc-label">Sealed At</span>
                                <span className="doc-date">{formatDate(doc.created_at)}</span>
                            </div>
                        </div>

                        <div className="doc-card-footer">
                            <a
                                href={`${IPFS_GATEWAY}${doc.ipfs_cid}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-ghost btn-xs"
                            >
                                View on IPFS ↗
                            </a>
                            <a
                                href={`${ETHERSCAN_BASE}${doc.transaction_hash}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-ghost btn-xs"
                            >
                                Etherscan ↗
                            </a>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
