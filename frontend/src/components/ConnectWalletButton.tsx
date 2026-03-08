import { useAccount, useConnect, useDisconnect } from 'wagmi';

export function ConnectWalletButton() {
    const { address, isConnected } = useAccount();
    const { connect, connectors, isPending } = useConnect();
    const { disconnect } = useDisconnect();

    if (isConnected && address) {
        return (
            <div className="wallet-connected">
                <span className="wallet-dot" aria-hidden="true" />
                <span className="wallet-address">
                    {address.slice(0, 6)}…{address.slice(-4)}
                </span>
                <button
                    className="btn-ghost btn-sm"
                    onClick={() => disconnect()}
                    aria-label="Disconnect wallet"
                >
                    Disconnect
                </button>
            </div>
        );
    }

    const injectedConnector = connectors.find((c) => c.id === 'injected') ?? connectors[0];

    return (
        <button
            className="btn-primary btn-sm"
            onClick={() => connect({ connector: injectedConnector })}
            disabled={isPending}
            aria-label="Connect wallet"
        >
            {isPending ? 'Connecting…' : '🦊 Connect Wallet'}
        </button>
    );
}
