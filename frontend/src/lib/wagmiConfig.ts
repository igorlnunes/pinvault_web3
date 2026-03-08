import { createConfig, http } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { injected, metaMask } from 'wagmi/connectors';
import { QueryClient } from '@tanstack/react-query';

const rpcUrl = import.meta.env.VITE_SEPOLIA_RPC_URL as string;

export const wagmiConfig = createConfig({
    chains: [sepolia],
    connectors: [
        injected(),
        metaMask(),
    ],
    transports: {
        [sepolia.id]: http(rpcUrl || 'https://rpc.sepolia.org'),
    },
});

export const queryClient = new QueryClient();
