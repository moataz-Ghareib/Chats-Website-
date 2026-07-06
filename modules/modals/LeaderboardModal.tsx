'use client';

const LEADERBOARD = [
  { rank: 1, name: 'Alex Johnson', score: 98, avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=1', badge: '🥇' },
  { rank: 2, name: 'Maria Garcia', score: 95, avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=1', badge: '🥈' },
  { rank: 3, name: 'Sam Wilson', score: 92, avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=1', badge: '🥉' },
  { rank: 4, name: 'Emma Davis', score: 89, avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=1', badge: '' },
  { rank: 5, name: 'James Lee', score: 85, avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=1', badge: '' },
  { rank: 6, name: 'You', score: 63, avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=1', badge: '', isYou: true },
];

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeaderboardModal({ isOpen, onClose }: LeaderboardModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#F1F5F9]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#FFF7ED] flex items-center justify-center text-lg">🏆</div>
            <h2 className="font-semibold text-[#1E293B]">Leaderboard</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F1F5F9] transition-colors">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#94A3B8]">
              <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <div className="bg-[#F0FDF4] border border-[#2DC572]/20 rounded-xl p-4 mb-4 flex items-center gap-3">
            <span className="text-2xl" aria-hidden="true">💪</span>
            <p className="text-sm font-medium text-[#166534] leading-relaxed text-right" dir="rtl">
              عظيم يا صديقي، أداءك في الكورس ده أفضل من 60% من باقي الطلبة، كمل عايز أشوف اسمك في الليدربورد هنا
            </p>
          </div>
          
          <div className="space-y-2">
            {LEADERBOARD.map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                  (entry as any).isYou ? 'bg-[#E8F8F0] border border-[#2DC572]' : 'hover:bg-[#F8FAFC]'
                }`}
              >
                <span className="w-7 text-center text-sm font-bold text-[#94A3B8]">
                  {entry.badge || `#${entry.rank}`}
                </span>
                <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
                  <img src={entry.avatar} alt={entry.name} className="w-full h-full object-cover" width={36} height={36} />
                </div>
                <p className={`flex-1 text-sm font-medium ${(entry as any).isYou ? 'text-[#2DC572]' : 'text-[#1E293B]'}`}>
                  {entry.name} {(entry as any).isYou && '(You)'}
                </p>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold text-[#1E293B]">{entry.score}</span>
                  <span className="text-xs text-[#94A3B8]">pts</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
