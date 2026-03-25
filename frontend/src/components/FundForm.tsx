"use client";

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useFundMeFund, useFundMeWithdraw } from '@/hooks/useFundMeWrites';
import { useFundMeReads } from '@/hooks/useFundMeReads';
import { ArrowRight, Download, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

export function FundForm() {
    const { address } = useAccount();
    const [amount, setAmount] = useState('0.1');

    const {
        fund,
        isPending: isFundPending,
        isSuccess: isFundSuccess,
        error: fundError,
        reset: resetFund
    } = useFundMeFund();

    const {
        withdraw,
        isPending: isWithdrawPending,
        isSuccess: isWithdrawSuccess,
        error: withdrawError,
        reset: resetWithdraw
    } = useFundMeWithdraw();

    const { refetchAmountFunded, refetchContractBalance, owner } = useFundMeReads(address);

    // Reactive strategy: refetch on success
    useEffect(() => {
        if (isFundSuccess || isWithdrawSuccess) {
            refetchAmountFunded();
            refetchContractBalance();

            const timer = setTimeout(() => {
                resetFund();
                resetWithdraw();
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [isFundSuccess, isWithdrawSuccess, refetchAmountFunded, refetchContractBalance, resetFund, resetWithdraw]);

    const handleFund = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || isNaN(Number(amount))) return;
        fund(amount);
    };

    const activeError = fundError || withdrawError;
    const isOwner = address && owner && address.toLowerCase() === (owner as string).toLowerCase();

    return (
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 max-w-xl mx-auto w-full">
            <h2 className="text-2xl font-bold text-white mb-6">Interact with FundMe</h2>

            <form onSubmit={handleFund} className="mb-8">
                <label className="block text-sm font-medium text-gray-400 mb-2">
                    Funding Amount (ETH)
                </label>
                <div className="flex gap-3">
                    <div className="relative flex-1">
                        <input
                            type="number"
                            step="0.001"
                            min="0"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            disabled={isFundPending}
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 transition-all font-mono"
                            placeholder="0.1"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                            ETH
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={isFundPending || !amount}
                        className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-medium transition-all active:scale-95 flex items-center gap-2 group min-w-[120px] justify-center"
                    >
                        {isFundPending ? (
                            <Loader2 size={20} className="animate-spin" />
                        ) : (
                            <>
                                Fund
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </div>
            </form>

            {isOwner && (
                <div className="pt-6 border-t border-white/10">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-lg font-medium text-white">Owner Controls</h3>
                            <p className="text-sm text-gray-400">Withdraw all accumulated funds</p>
                        </div>
                        <button
                            onClick={() => withdraw()}
                            disabled={isWithdrawPending}
                            className="bg-white/10 hover:bg-white/20 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl font-medium transition-all flex items-center gap-2"
                        >
                            {isWithdrawPending ? (
                                <Loader2 size={18} className="animate-spin" />
                            ) : (
                                <>
                                    <Download size={18} />
                                    Withdraw
                                </>
                            )}
                        </button>
                    </div>
                </div>
            )}

            {/* Status Messages */}
            {(isFundSuccess || isWithdrawSuccess) && (
                <div className="mt-6 bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-xl flex items-center gap-3">
                    <CheckCircle2 size={20} />
                    <p className="text-sm font-medium">Transaction successful!</p>
                </div>
            )}

            {activeError && (
                <div className="mt-6 bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl flex items-start gap-3">
                    <AlertCircle size={20} className="shrink-0 mt-0.5" />
                    <div className="text-sm break-all">
                        <span className="font-medium block mb-1">Transaction failed</span>
                        <span className="opacity-80">{(activeError as any)?.shortMessage || activeError.message}</span>
                    </div>
                </div>
            )}
        </div>
    );
}
