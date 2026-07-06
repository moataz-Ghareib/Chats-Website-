import Link from 'next/link';

export function BreadcrumbNav() {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-content-muted mb-4 flex-wrap" aria-label="Breadcrumb">
      <Link href="/" className="hover:text-brand transition-colors focus-visible:ring focus-visible:ring-brand">Home</Link>
      <ChevronRight />
      <Link href="/courses" className="hover:text-brand transition-colors focus-visible:ring focus-visible:ring-brand">Courses</Link>
      <ChevronRight />
      <span className="text-content-primary font-medium" aria-current="page">Course Details</span>
    </nav>
  );
}

function ChevronRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 flex-shrink-0" aria-hidden="true">
      <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
