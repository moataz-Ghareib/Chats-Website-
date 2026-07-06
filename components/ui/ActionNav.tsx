import React from 'react';

interface ActionNavProps {
  onCurriculumClick: () => void;
  onCommentsClick: () => void;
  onAskClick: () => void;
  onLeaderboardClick: () => void;
}

export function ActionNav({ onCurriculumClick, onCommentsClick, onAskClick, onLeaderboardClick }: ActionNavProps) {
  const actions = [
    {
      label: 'Curriculum',
      onClick: onCurriculumClick,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M14 6.5h7M14 10.5h5M14 17.5h7M14 21.5h5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      ),
      color: 'hover:text-info hover:bg-info-surface hover:border-info/30',
    },
    {
      label: 'Comments',
      onClick: onCommentsClick,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      ),
      color: 'hover:text-brand hover:bg-brand-surface hover:border-brand/30',
    },
    {
      label: 'Ask',
      onClick: onAskClick,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
          <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.75" />
          <path d="M9.5 9.5a2.75 2.75 0 0 1 5.25 1.1c0 1.65-2.5 2.4-2.5 2.4V14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="17" r="0.75" fill="currentColor" />
        </svg>
      ),
      color: 'hover:text-alert hover:bg-alert-surface hover:border-alert/30',
    },
    {
      label: 'Leaderboard',
      onClick: onLeaderboardClick,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
          <path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 20h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      ),
      color: 'hover:text-warning hover:bg-warning-surface hover:border-warning/30',
    },
  ];

  return (
    <div className="flex items-center gap-3 mt-4">
      {actions.map((action) => (
        <button
          key={action.label}
          onClick={action.onClick}
          title={action.label}
          className={`w-9 h-9 flex items-center justify-center rounded-full border border-border-ui text-content-secondary transition-all duration-150 active:scale-95 focus-visible:ring focus-visible:ring-brand ${action.color}`}
          aria-label={action.label}
        >
          {action.icon}
        </button>
      ))}
    </div>
  );
}
