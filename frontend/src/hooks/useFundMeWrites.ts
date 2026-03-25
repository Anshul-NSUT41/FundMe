import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { FUNDME_ABI } from '../constants/abi';
import { FUNDME_ADDRESS } from '../constants/config';
import { parseEther } from 'viem';

export function useFundMeFund() {
    const { data: hash, writeContract, error: writeError, isPending: isWritePending, reset } = useWriteContract();
    const { isLoading: isConfirming, isSuccess: isConfirmed, error: txError } = useWaitForTransactionReceipt({ hash });

    const fund = (ethAmount: string) => {
        writeContract({
            address: FUNDME_ADDRESS,
            abi: FUNDME_ABI,
            functionName: 'fund',
            value: parseEther(ethAmount),
        });
    };

    return {
        fund,
        isPending: isWritePending || isConfirming,
        isSuccess: isConfirmed,
        error: writeError || txError,
        hash,
        reset
    };
}

export function useFundMeWithdraw() {
    const { data: hash, writeContract, error: writeError, isPending: isWritePending, reset } = useWriteContract();
    const { isLoading: isConfirming, isSuccess: isConfirmed, error: txError } = useWaitForTransactionReceipt({ hash });

    const withdraw = () => {
        writeContract({
            address: FUNDME_ADDRESS,
            abi: FUNDME_ABI,
            functionName: 'withdraw',
        });
    };

    return {
        withdraw,
        isPending: isWritePending || isConfirming,
        isSuccess: isConfirmed,
        error: writeError || txError,
        hash,
        reset
    };
}
