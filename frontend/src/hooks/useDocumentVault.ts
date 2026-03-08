import { useWriteContract, useWaitForTransactionReceipt, useSwitchChain } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { ABI, CONTRACT_ADDRESS } from '../lib/contractABI';

export function useDocumentVault() {
    const { writeContractAsync, isPending, data: hash, error: writeError } = useWriteContract();
    const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({ hash });
    const { switchChainAsync } = useSwitchChain();

    const storeDocument = async (ipfsCid: string): Promise<`0x${string}`> => {
        await switchChainAsync({ chainId: sepolia.id });
        const txHash = await writeContractAsync({
            address: CONTRACT_ADDRESS,
            abi: ABI,
            functionName: 'storeDocument',
            args: [ipfsCid],
            chainId: sepolia.id,
        });
        return txHash;
    };

    return {
        storeDocument,
        isPending,
        isConfirming,
        isConfirmed,
        txHash: hash,
        writeError,
    };
}
