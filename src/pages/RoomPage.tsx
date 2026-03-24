import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ClayCard } from '../components/ui/ClayCard';
import { ClayButton } from '../components/ui/ClayButton';
import { ClayInput } from '../components/ui/ClayInput';
import { Play, Pause, SkipForward, SkipBack, Users, MessageSquare, Copy, Check, ArrowLeft, Volume2, Music2, Send } from 'lucide-react';

interface ChatMessage {
  id: string;
  user: string;
  text: string;
  timestamp: Date;
}

const SAMPLE_TRACKS = [
  { title: 'Midnight Pulse', artist: 'Neon Waves' },
  { title: 'Starlight Fade', artist: 'Lunar Echo' },
  { title: 'Electric Dream', artist: 'SynthVault' },
];

export default function RoomPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [progress, setProgress] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', user: 'System', text: `Welcome to room ${id}! Share the code to invite friends.`, timestamp: new Date() },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Simulate progress bar
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setCurrentTrack(t => (t + 1) % SAMPLE_TRACKS.length);
          return 0;
        }
        return prev + 0.5;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const copyRoomCode = () => {
    navigator.clipboard.writeText(id || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setMessages(prev => [...prev, {
      id: Math.random().toString(),
      user: 'You',
      text: newMessage,
      timestamp: new Date()
    }]);
    setNewMessage('');
  };

  const nextTrack = () => {
    setCurrentTrack(t => (t + 1) % SAMPLE_TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrack(t => (t - 1 + SAMPLE_TRACKS.length) % SAMPLE_TRACKS.length);
    setProgress(0);
  };

  const track = SAMPLE_TRACKS[currentTrack];

  return (
    <div className="min-h-[calc(100vh-5rem)] flex flex-col gap-6 fade-in">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="p-3 bg-white rounded-2xl clay-card text-gray-500 hover:text-purple-600 transition-colors cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#1e1b4b]">Room Session</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm text-gray-500 font-mono bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-100">
                #{id}
              </span>
              <button onClick={copyRoomCode} className="text-gray-400 hover:text-purple-600 transition-colors cursor-pointer">
                {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
              </button>
            </div>
          </div>
        </div>

        <ClayCard className="!py-2 !px-4 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <Users size={18} className="text-purple-500" />
          <span className="font-semibold text-gray-700 text-sm">1 Listener</span>
        </ClayCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Player Section */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <ClayCard className="flex-1 flex flex-col items-center justify-center relative overflow-hidden min-h-[400px]">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-pink-500/5" />

            {/* Album art placeholder */}
            <div className={`w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-gradient-to-tr from-purple-300 to-pink-300 shadow-2xl mb-6 flex items-center justify-center p-1.5 ${isPlaying ? 'animate-spin-slow' : ''}`}>
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center border-4 border-white shadow-inner">
                <Music2 size={64} className="text-purple-300" />
              </div>
            </div>

            {/* Track info */}
            <h2 className="text-2xl font-bold text-gray-800 text-center mb-1 z-10">{track.title}</h2>
            <p className="text-gray-500 text-center mb-6 z-10">{track.artist}</p>

            {/* Progress bar */}
            <div className="w-full max-w-sm mx-auto mb-6 z-10 px-4">
              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between mt-1.5 text-[10px] text-gray-400 font-mono">
                <span>{Math.floor(progress * 2.1 / 60)}:{String(Math.floor(progress * 2.1) % 60).padStart(2, '0')}</span>
                <span>3:30</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-5 z-10">
              <button onClick={prevTrack} className="p-3 text-gray-400 hover:text-purple-600 transition-colors cursor-pointer">
                <SkipBack size={22} />
              </button>

              <ClayButton
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-18 h-18 !rounded-full !p-0 flex items-center justify-center"
              >
                {isPlaying
                  ? <Pause size={28} fill="currentColor" />
                  : <Play size={28} fill="currentColor" className="ml-1" />
                }
              </ClayButton>

              <button onClick={nextTrack} className="p-3 text-gray-400 hover:text-purple-600 transition-colors cursor-pointer">
                <SkipForward size={22} />
              </button>

              <button className="p-3 text-gray-400 hover:text-purple-600 transition-colors cursor-pointer">
                <Volume2 size={22} />
              </button>
            </div>
          </ClayCard>
        </div>

        {/* Chat Section */}
        <ClayCard className="flex flex-col h-[480px] lg:h-auto !p-0 overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center gap-2 bg-gray-50/50 shrink-0">
            <MessageSquare size={18} className="text-purple-500" />
            <h3 className="font-semibold text-gray-700">Room Chat</h3>
          </div>

          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 bg-[#fdfcff]/50">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`p-3 rounded-2xl shadow-sm border border-gray-50 w-max max-w-[85%] ${
                  msg.user === 'You'
                    ? 'bg-purple-50 self-end rounded-br-sm'
                    : msg.user === 'System'
                      ? 'bg-gray-50 self-center text-center !max-w-full !w-full'
                      : 'bg-white self-start rounded-bl-sm'
                }`}
              >
                {msg.user !== 'System' && (
                  <span className="text-[10px] font-bold text-purple-600 mb-0.5 block uppercase tracking-wider">{msg.user}</span>
                )}
                <p className={`text-sm ${msg.user === 'System' ? 'text-gray-400 text-xs' : 'text-gray-700'}`}>{msg.text}</p>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-100 shrink-0">
            <div className="flex gap-2">
              <ClayInput
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="!py-2.5 text-sm"
              />
              <ClayButton type="submit" className="!px-3.5 !py-2.5 !rounded-xl">
                <Send size={16} />
              </ClayButton>
            </div>
          </form>
        </ClayCard>
      </div>
    </div>
  );
}
