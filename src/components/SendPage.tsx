import { useState } from 'react';
import { ArrowLeft, Send } from 'lucide-react';

interface SendPageProps {
  onBack: () => void;
}

export function SendPage({ onBack }: SendPageProps) {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedCrypto, setSelectedCrypto] = useState('BTC');
  const [note, setNote] = useState('');

  const cryptoOptions = [
    { symbol: 'BTC', name: 'Bitcoin', balance: '0.00123' },
    { symbol: 'ETH', name: 'Ethereum', balance: '0.045' },
    { symbol: 'USDT', name: 'Tether', balance: '33.89' },
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (recipient && amount) {
      alert(`Sending ${amount} ${selectedCrypto} to ${recipient}`);
      // Here you would implement the actual send logic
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
        <h1 className="text-xl">Send Crypto</h1>
      </header>

      {/* Form */}
      <form onSubmit={handleSend} className="px-6 py-8 space-y-6">
        {/* Select Crypto */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Select Cryptocurrency</label>
          <div className="grid grid-cols-3 gap-3">
            {cryptoOptions.map((crypto) => (
              <button
                key={crypto.symbol}
                type="button"
                onClick={() => setSelectedCrypto(crypto.symbol)}
                className={`py-4 px-3 rounded-xl transition-all ${
                  selectedCrypto === crypto.symbol
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-700'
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
        <div className="bg-[#2a2a2a] rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Available Balance</span>
            <span className="text-emerald-400">
              {selectedCryptoData?.balance} {selectedCrypto}
            </span>
          </div>
        </div>

        {/* Recipient Address */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Recipient Address</label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Enter wallet address or email"
            className="w-full bg-[#2a2a2a] border border-gray-700 rounded-xl py-4 px-4 focus:outline-none focus:border-emerald-500 transition-colors"
            required
          />
        </div>

        {/* Amount */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Amount</label>
          <div className="relative">
            <input
              type="number"
              step="0.00000001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-[#2a2a2a] border border-gray-700 rounded-xl py-4 px-4 pr-20 focus:outline-none focus:border-emerald-500 transition-colors"
              required
            />
            <button
              type="button"
              onClick={() => setAmount(selectedCryptoData?.balance || '')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-400 text-sm hover:text-emerald-300"
            >
              MAX
            </button>
          </div>
        </div>

        {/* Note (Optional) */}
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Note (Optional)</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note..."
            rows={3}
            className="w-full bg-[#2a2a2a] border border-gray-700 rounded-xl py-4 px-4 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
          />
        </div>

        {/* Transaction Fee */}
        <div className="bg-[#2a2a2a] rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Network Fee</span>
            <span className="text-white">~0.0001 {selectedCrypto}</span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 rounded-xl py-4 flex items-center justify-center gap-2 transition-all"
        >
          <Send className="w-5 h-5" />
          Send {selectedCrypto}
        </button>

        <p className="text-center text-sm text-gray-400">
          Double check the recipient address before sending
        </p>
      </form>
    </div>
  );
}
