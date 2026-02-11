import { Eye, EyeOff } from 'lucide-react';
import { useState , useEffect} from 'react';
import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../utils/supabase/info';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

interface BalanceCardProps {
  onSend: () => void;
  onWithdraw: () => void;
  Userid : string;
}

export function BalanceCard({ onSend, onWithdraw ,Userid}: BalanceCardProps) {
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);
    const [currentbalance, setCurrentBalance] = useState(0.00); // Example balance in cents
  

useEffect(() => {

    const fetchBalance = async () => {
      try {
        const { data, error } = await supabase
          .from('user_balances')
          .select('balance')
          .eq('user_id', Userid)
          .single();

        if (error) {
          console.error('Error fetching balance:', error);
        } else if (data) {
          setCurrentBalance(data.balance);
        }
      } catch (error) {
        console.error('Unexpected error fetching balance:', error);
      }
    }
    fetchBalance();
  
}, [])

  
  
  
  
  
  
    return (
    <div className="bg-[#2a2a2a] rounded-2xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-gray-300">Saldo Total</span>
          <button
            onClick={() => setIsBalanceVisible(!isBalanceVisible)}
            className="text-emerald-400"
          >
            {isBalanceVisible ? (
              <Eye className="w-5 h-5" />
            ) : (
              <EyeOff className="w-5 h-5" />
            )}
          </button>
        </div>
        <button className="text-emerald-400">View Assets</button>
      </div>

      <div className="text-4xl">
        {isBalanceVisible ? `$${currentbalance}`: '$ •••••'}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button onClick={onSend} className="py-3 rounded-full bg-[#3a3a3a] hover:bg-[#4a4a4a] transition-colors">
          deposit
        </button>
        <button onClick={onWithdraw} className="py-3 rounded-full bg-[#3a3a3a] hover:bg-[#4a4a4a] transition-colors">
          Withdraw
        </button>
      </div>
    </div>
  );
}