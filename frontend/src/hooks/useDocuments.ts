import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';

export interface DocumentRecord {
    id: string;
    user_id: string;
    filename: string;
    ipfs_cid: string;
    transaction_hash: string;
    created_at: string;
}

export function useDocuments() {
    const { user } = useAuth();
    const [documents, setDocuments] = useState<DocumentRecord[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchDocuments = useCallback(async () => {
        if (!user) {
            setDocuments([]);
            return;
        }
        setLoading(true);
        setError(null);
        const { data, error: err } = await supabase
            .from('documents')
            .select('*')
            .order('created_at', { ascending: false });

        if (err) setError(err.message);
        else setDocuments(data as DocumentRecord[]);
        setLoading(false);
    }, [user]);

    const addDocument = async (doc: Omit<DocumentRecord, 'id' | 'created_at' | 'user_id'>) => {
        if (!user) throw new Error('Not authenticated');
        const { error: err } = await supabase.from('documents').insert({
            ...doc,
            user_id: user.id,
        });
        if (err) throw new Error(err.message);
        await fetchDocuments();
    };

    useEffect(() => {
        fetchDocuments();
    }, [fetchDocuments]);

    return { documents, loading, error, fetchDocuments, addDocument };
}
