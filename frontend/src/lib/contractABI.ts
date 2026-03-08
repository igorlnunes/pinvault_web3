export const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS as `0x${string}`;

export const ABI = [
    {
        type: 'function',
        name: 'storeDocument',
        inputs: [{ name: '_ipfsCid', type: 'string', internalType: 'string' }],
        outputs: [],
        stateMutability: 'nonpayable',
    },
    {
        type: 'function',
        name: 'getDocumentCount',
        inputs: [{ name: '_owner', type: 'address', internalType: 'address' }],
        outputs: [{ name: 'count', type: 'uint256', internalType: 'uint256' }],
        stateMutability: 'view',
    },
    {
        type: 'function',
        name: 'documentCount',
        inputs: [{ name: '', type: 'address', internalType: 'address' }],
        outputs: [{ name: '', type: 'uint256', internalType: 'uint256' }],
        stateMutability: 'view',
    },
    {
        type: 'function',
        name: 'MAX_CID_LENGTH',
        inputs: [],
        outputs: [{ name: '', type: 'uint256', internalType: 'uint256' }],
        stateMutability: 'view',
    },
    {
        type: 'event',
        name: 'DocumentStored',
        inputs: [
            { name: 'owner', type: 'address', indexed: true, internalType: 'address' },
            { name: 'ipfsCid', type: 'string', indexed: false, internalType: 'string' },
            { name: 'timestamp', type: 'uint256', indexed: false, internalType: 'uint256' },
        ],
        anonymous: false,
    },
    { type: 'error', name: 'CidTooLong', inputs: [{ name: 'length', type: 'uint256', internalType: 'uint256' }] },
    { type: 'error', name: 'EmptyCid', inputs: [] },
] as const;
