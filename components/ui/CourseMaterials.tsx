import React from 'react';

const COURSE_META = [
  { icon: 'clock', label: 'Duration', value: '3 weeks', highlight: false },
  { icon: 'book', label: 'Lessons', value: '8', highlight: false },
  { icon: 'users', label: 'Enrolled', value: '65 students', highlight: true },
  { icon: 'globe', label: 'Language', value: 'English', highlight: true },
];

function MetaIcon({ type }: { type: string }) {
  switch (type) {
    case 'clock':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-content-muted" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-content-muted" aria-hidden="true">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'users':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-content-muted" aria-hidden="true">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-content-muted" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="2" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
  }
}

export function CourseMaterials() {
  return (
    <div className="w-full">
      <h2 className="text-xl font-semibold text-content-primary mb-6">Course Materials</h2>
      
      <section className="bg-white rounded-xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-border-ui/50 p-6 lg:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16">
          
          {/* Column 1 */}
          <div className="flex flex-col">
            {COURSE_META.map((item, index) => (
              <div 
                key={`col1-${item.label}`} 
                className={`flex items-center justify-between py-4 ${
                  index !== COURSE_META.length - 1 ? 'border-b border-border-ui/60' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-content-muted">
                    <MetaIcon type={item.icon} />
                  </div>
                  <span className="text-[11px] leading-[16px] font-normal font-inter text-content-secondary">{item.label}:</span>
                </div>
                <span className={`text-[11px] leading-[16px] font-normal font-inter ${item.highlight ? 'text-brand' : 'text-content-primary'}`}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Column 2 */}
          <div className="flex flex-col">
            {COURSE_META.map((item, index) => (
              <div 
                key={`col2-${item.label}`} 
                className={`flex items-center justify-between py-4 ${
                  index !== COURSE_META.length - 1 ? 'border-b border-border-ui/60' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-content-muted">
                    <MetaIcon type={item.icon} />
                  </div>
                  <span className="text-[11px] leading-[16px] font-normal font-inter text-content-secondary">{item.label}:</span>
                </div>
                <span className={`text-[11px] leading-[16px] font-normal font-inter ${item.highlight ? 'text-brand' : 'text-content-primary'}`}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
