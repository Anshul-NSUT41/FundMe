import { useReadContract, useBalance } from 'wagmi';
import { FUNDME_ABI } from '../constants/abi';
import { FUNDME_ADDRESS } from '../constants/config';

export function useFundMeReads(userAddress?: `0x${string}`) {
    const { data: version, isLoading: isVersionLoading } = useReadContract({
        address: FUNDME_ADDRESS,
        abi: FUNDME_ABI,
        functionName: 'getVersion',
    });

    const { data: owner, isLoading: isOwnerLoading } = useReadContract({
        address: FUNDME_ADDRESS,
        abi: FUNDME_ABI,
        functionName: 'getOwner',
    });

    const { data: amountFunded, refetch: refetchAmountFunded, isLoading: isAmountFundedLoading } = useReadContract({
        address: FUNDME_ADDRESS,
        abi: FUNDME_ABI,
        functionName: 'getAddressToAmountFunded',
        args: userAddress ? [userAddress] : undefined,
        query: {
            enabled: !!userAddress,
        }
    });

    const { data: contractBalance, refetch: refetchContractBalance, isLoading: isBalanceLoading } = useBalance({
        address: FUNDME_ADDRESS,
    });

    return {
        version,
        isVersionLoading,
        owner,
        isOwnerLoading,
        amountFunded,
        refetchAmountFunded,
        isAmountFundedLoading,
        contractBalance,
        refetchContractBalance,
        isBalanceLoading
    };
}
