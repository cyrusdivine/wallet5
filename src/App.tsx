import { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { SignUpPage } from './components/SignUpPage';
import { HomePage } from './components/HomePage';
import { ChatPage } from './components/ChatPage';
import { SendPage } from './components/SendPage';
import { WithdrawPage } from './components/WithdrawPage';
import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './utils/supabase/info';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

export default function App() {

   useEffect( () => {
  checkSession();
 
  }, []);
  const [currentPage, setCurrentPage] = useState<'login' | 'signup' | 'home' | 'chat' | 'send' | 'withdraw'>('login');
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>("");

  


          




const checkSession = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.access_token) {
      setAccessToken(session.access_token);
      setUser(session.user);
      setCurrentPage('home');

     


      }
    
    }
  catch (error) {
    console.log('Session check error:', error);
  }

    
      

}
   

    
    
      



  const handleLogin = async (email: string, password: string) => {
    try {
      const { data: { session }, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        alert('Login failed: ' + error.message);
        return;
      }

      if (session?.access_token) {
        setAccessToken(session.access_token);
        setUser(session.user);
        setCurrentPage('home');
      }
    } catch (error) {
      console.log('Login error:', error);
      alert('Login failed');
    }
  };

  const handleSignUp = async (email: string, password: string, name: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d491a504/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ email, password, name }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert('Sign up failed: ' + data.error);
        return;
      }
  

   

      alert('Account created successfully! Please log in.');
      setCurrentPage('login');
    } catch (error) {
      console.log('Sign up error:', error);
      alert('Sign up failed');
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      setAccessToken(null);
      setUser(null);
      setCurrentPage('login');
    } catch (error) {
      console.log('Logout error:', error);
    }
  };

  const handleOpenChat = () => {
    setCurrentPage('chat');
  };

  const handleOpenSend = () => {
      alert(`click on the link to chat with admin to complete deposit
        \n  https://wa.me/message/PISETGGYAHDTI1 `);

    
  };

  const handleOpenWithdraw = () => {
    setCurrentPage('withdraw');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
  };

  if (currentPage === 'login') {
    return (
      <LoginPage
        onLogin={handleLogin}
        onNavigateToSignUp={() => setCurrentPage('signup')}
      />
    );
  }

  if (currentPage === 'signup') {
    return (
      <SignUpPage
        onSignUp={handleSignUp}
        onNavigateToLogin={() => setCurrentPage('login')}
        
      />
    );
  }

  if (currentPage === 'chat') {
    return (
      <ChatPage
        accessToken={accessToken!}
        user={user}
        onBack={handleBackToHome}
      />
    );
  }

  if (currentPage === 'send') {
    return <SendPage onBack={handleBackToHome} />;
  }

  if (currentPage === 'withdraw') {
    return <WithdrawPage onBack={handleBackToHome} />;
  }

  return (
    <HomePage
      onLogout={handleLogout}
      onOpenChat={handleOpenChat}
      onOpenSend={handleOpenSend}
      onOpenWithdraw={handleOpenWithdraw}
      userName={user?.user_metadata?.name || user?.email}
      Userid={user?.id}
    />
  );
}