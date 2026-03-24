import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClayCard } from '../components/ui/ClayCard';
import { ClayInput } from '../components/ui/ClayInput';
import { ClayButton } from '../components/ui/ClayButton';
import { Plus, Users, Hash, Music, Music2, Headphones, Radio } from 'lucide-react';

export default function DashboardPage() {
  const [roomId, setRoomId] = useState('');
  const navigate = useNavigate();

  const handleCreateRoom = () => {
    const newRoomId = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigate(`/room/${newRoomId}`);
  };

  const handleJoinRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (roomId.trim()) {
      navigate(`/room/${roomId.toUpperCase()}`);
    }
  };

  return (
    <div className="space-y-10 fade-in">
      {/* Hero Header */}
      <header className="text-center py-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Music size={36} className="text-[#8b5cf6] animate-bounce" style={{ animationDelay: '0s' }} />
          <h1 className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 bg-clip-text text-transparent">
            SynchroBeats
          </h1>
          <Music2 size={36} className="text-[#ec4899] animate-bounce" style={{ animationDelay: '0.2s' }} />
        </div>
        <p className="text-lg text-gray-500 max-w-md mx-auto">
          Listen together, anywhere. Create a room and share the vibe with friends in perfect sync.
        </p>
      </header>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-2 gap-8">
        <ClayCard className="flex flex-col h-full">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 bg-gradient-to-br from-purple-100 to-violet-200 text-purple-600 rounded-2xl">
              <Plus size={24} />
            </div>
            <h2 className="text-xl font-bold text-[#1e1b4b]">Create a Room</h2>
          </div>
          <p className="text-gray-500 mb-8 flex-1 leading-relaxed">
            Start a new listening session. A unique room code is generated instantly — share it with friends!
          </p>
          <ClayButton onClick={handleCreateRoom} className="w-full h-14 text-lg">
            <Radio size={20} />
            Create New Room
          </ClayButton>
        </ClayCard>

        <ClayCard className="flex flex-col h-full">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 bg-gradient-to-br from-pink-100 to-rose-200 text-pink-600 rounded-2xl">
              <Users size={24} />
            </div>
            <h2 className="text-xl font-bold text-[#1e1b4b]">Join a Room</h2>
          </div>
          <p className="text-gray-500 mb-8 flex-1 leading-relaxed">
            Got an invite code? Paste it below and jump right into the session.
          </p>
          <form onSubmit={handleJoinRoom} className="flex gap-3">
            <div className="relative flex-1">
              <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <ClayInput
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                placeholder="ROOM CODE"
                className="pl-10 h-14 text-lg uppercase font-mono tracking-widest"
                maxLength={6}
              />
            </div>
            <ClayButton type="submit" variant="secondary" className="h-14 px-8">
              <Headphones size={20} />
              Join
            </ClayButton>
          </form>
        </ClayCard>
      </div>

      {/* Footer */}
      <footer className="text-center pt-6 pb-2">
        <p className="text-xs text-gray-400">
          SynchroBeats &copy; {new Date().getFullYear()} &mdash; Built with ❤️
        </p>
      </footer>
    </div>
  );
}
