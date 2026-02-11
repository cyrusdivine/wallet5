import { useState } from 'react';
import { ArrowLeft, ArrowDownToLine, CreditCard, Building2 } from 'lucide-react';

interface WithdrawPageProps {
  onBack: () => void;
}

export function WithdrawPage({ onBack }: WithdrawPageProps) {
  const [amount, setAmount] = useState('');
  const [selectedCrypto, setSelectedCrypto] = useState('USDT');
  const [withdrawMethod, setWithdrawMethod] = useState<'bank' | 'card'>('bank');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');
  const [bankName, setBankName] = useState('');

  const cryptoOptions = [
    { symbol: 'USDT', name: 'Tether', balance: '33.89', usdValue: '33.89' },
    { symbol: 'USDC', name: 'USD Coin', balance: '0.00', usdValue: '0.00' },
    { symbol: 'BTC', name: 'Bitcoin', balance: '0.00123', usdValue: '52.40' },
  ];

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount && accountNumber && accountName) {
      alert(`INCORRECT PIN `);
      // Here you would implement the actual withdraw logic
      onBack();
    }
  };

  const selectedCryptoData = cryptoOptions.find(c => c.symbol === selectedCrypto);

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white">
      {/* Header */}
      <header className="bg-[#2a2a2a] px-6 py-4 flex items-center gap-4">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-lg bg-[#3a3a3a] hover:bg-[#4a4a4a] flex items-center justify-center transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl">Withdraw to Fiat</h1>
      </header>

      {/* Form */}
      <form onSubmit={handleWithdraw} className="px-6 py-8 space-y-6">
        {/* Withdrawal Method */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Withdrawal Method</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setWithdrawMethod('bank')}
              className={`py-4 px-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                withdrawMethod === 'bank'
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-700'
                  : 'bg-[#2a2a2a] hover:bg-[#3a3a3a]'
              }`}
            >
              <Building2 className="w-5 h-5" />
              Bank Account
            </button>
            <button
              type="button"
              onClick={() => setWithdrawMethod('card')}
              className={`py-4 px-4 rounded-xl transition-all flex items-center justify-center gap-2 ${
                withdrawMethod === 'card'
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-700'
                  : 'bg-[#2a2a2a] hover:bg-[#3a3a3a]'
              }`}
            >
              <CreditCard className="w-5 h-5" />
              Debit Card
            </button>
          </div>
        </div>

        {/* Select Crypto */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400">From Cryptocurrency</label>
          <div className="grid grid-cols-3 gap-3">
            {cryptoOptions.map((crypto) => (
              <button
                key={crypto.symbol}
                type="button"
                onClick={() => setSelectedCrypto(crypto.symbol)}
                className={`py-4 px-3 rounded-xl transition-all ${
                  selectedCrypto === crypto.symbol
                    ? 'bg-gradient-to-r from-purple-600 to-purple-700'
                    : 'bg-[#2a2a2a] hover:bg-[#3a3a3a]'
                }`}
              >
                <div className="text-sm">{crypto.symbol}</div>
                <div className="text-xs text-gray-400 mt-1">{crypto.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Available Balance */}
     

        {/* Amount */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Amount (USD)</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-[#2a2a2a] border border-gray-700 rounded-xl py-4 pl-8 pr-20 focus:outline-none focus:border-emerald-500 transition-colors"
              required
            />
           
          </div>
        </div>

        {/* Bank/Card Details */}
        {withdrawMethod === 'bank' ? (
          <>
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Bank Name</label>
              <input
                type="text"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                placeholder="Enter your bank name"
                className="w-full bg-[#2a2a2a] border border-gray-700 rounded-xl py-4 px-4 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Account Number</label>
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="Enter account number"
                className="w-full bg-[#2a2a2a] border border-gray-700 rounded-xl py-4 px-4 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Account Holder Name</label>
              <input
                type="text"
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                placeholder="Enter account holder name"
                className="w-full bg-[#2a2a2a] border border-gray-700 rounded-xl py-4 px-4 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>
          </>
        ) : (
          <>
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Card Number</label>
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="Enter card number"
                maxLength={16}
                className="w-full bg-[#2a2a2a] border border-gray-700 rounded-xl py-4 px-4 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Cardholder Name</label>
              <input
                type="text"
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                placeholder="Enter cardholder name"
                className="w-full bg-[#2a2a2a] border border-gray-700 rounded-xl py-4 px-4 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>
          </>
        )}

            <div className="space-y-2">
          <label className="text-sm text-gray-400">4 DIGIT PIN</label>
          <div className="relative">
          
            <input
    
              
              
              
              placeholder='****'
              className="w-full bg-[#2a2a2a] border border-gray-700 rounded-xl py-4 pl-8 pr-20 focus:outline-none focus:border-emerald-500 transition-colors"
              required
            />
           
          </div>
        </div>


     

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 rounded-xl py-4 flex items-center justify-center gap-2 transition-all"
        >
          <ArrowDownToLine className="w-5 h-5" />
          Withdraw to {withdrawMethod === 'bank' ? 'Bank' : 'Card'}
        </button>

        <p className="text-center text-sm text-gray-400">
          Processing time: 1-3 business days
        </p>
      </form>
    </div>
  );
}
