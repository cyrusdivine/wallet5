import { useState } from 'react';
import { BalanceCard } from './BalanceCard';
import { NotificationCard } from './NotificationCard';
import { ActionCard } from './ActionCard';
import { SecurityAlert } from './SecurityAlert';
import { BottomNav } from './BottomNav';
import { Bell, Menu, LogOut, MessageCircle } from 'lucide-react';

interface HomePageProps {
  onLogout: () => void;
  onOpenChat: () => void;
  onOpenSend: () => void;
  onOpenWithdraw: () => void;
  userName?: string;
  Userid : string;
}

export function HomePage({ onLogout, onOpenChat, onOpenSend, onOpenWithdraw, userName , Userid}: HomePageProps) {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white pb-20">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <div className="space-y-1">
          <h1 className="text-xl">Ajuda</h1>
          {userName && <p className="text-sm text-gray-400">Welcome, {userName}</p>}
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenChat}
            className="w-10 h-10 bg-emerald-600 hover:bg-emerald-500 rounded-lg flex items-center justify-center transition-colors"
            title="Chat with Admin"
          >
            <MessageCircle className="w-5 h-5" />
          </button>
          <div className="relative">
            <Bell className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs">
              4
            </span>
          </div>
          <button
            onClick={onLogout}
            className="w-10 h-10 bg-red-600 hover:bg-red-500 rounded-lg flex items-center justify-center transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 space-y-4">
        <BalanceCard onSend={onOpenSend} onWithdraw={onOpenWithdraw} Userid={Userid}/>

        <NotificationCard />

        <div className="grid grid-cols-2 gap-4">
          <ActionCard
            title="Buy Crypto"
            image="https://images.unsplash.com/photo-1623227451471-8da3c2dec487?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjBiaXRjb2luJTIwY3J5cHRvY3VycmVuY3l8ZW58MXx8fHwxNzYzNTUwODUzfDA&ixlib=rb-4.1.0&q=80&w=1080"
          />
          <ActionCard
            title="Sell Crypto"
            image="https://images.unsplash.com/photo-1636703781908-a5e63be992a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdGVjaG5vbG9neSUyMG5ldHdvcmt8ZW58MXx8fHwxNzYzNTQ4Mjg2fDA&ixlib=rb-4.1.0&q=80&w=1080"
          />
        </div>

        <SecurityAlert />

        <div className="grid grid-cols-2 gap-4">
          <button className="h-16 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 flex items-center justify-center hover:from-emerald-500 hover:to-emerald-600 transition-all">
            Earn Crypto
          </button>
          <button className="h-16 rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 flex items-center justify-center hover:from-purple-500 hover:to-purple-600 transition-all">
            Swap Crypto
          </button>
        </div>
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}