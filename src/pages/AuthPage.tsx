import React, { useState } from 'react';
import { ClayCard } from '../components/ui/ClayCard';
import { ClayInput } from '../components/ui/ClayInput';
import { ClayButton } from '../components/ui/ClayButton';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';
import { Music, Music2 } from 'lucide-react';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = isLogin 
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });
      
    if (error) {
      alert(error.message);
    } else {
      navigate('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="flex items-center gap-3 mb-10 text-primary animate-pulse">
        <Music size={40} className="text-[#8b5cf6]" />
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          SynchroBeats
        </h1>
        <Music2 size={40} className="text-[#ec4899]" />
      </div>

      <ClayCard className="w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-[#1e1b4b]">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        
        <form onSubmit={handleAuth} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1 ml-1 text-left">Email Address</label>
            <ClayInput 
              type="email" 
              placeholder="you@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1 ml-1 text-left">Password</label>
            <ClayInput 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <ClayButton type="submit" className="w-full mt-4" disabled={loading}>
            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Sign Up')}
          </ClayButton>
        </form>

        <div className="mt-6 text-center">
          <button 
            type="button"
            className="text-sm font-medium text-[#8b5cf6] hover:text-[#a78bfa] transition-colors"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
          </button>
        </div>
      </ClayCard>
    </div>
  );
}
