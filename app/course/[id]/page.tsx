import { BreadcrumbNav } from '@/components/ui/BreadcrumbNav';
import CourseLayoutClient from './CourseLayoutClient';

export function generateStaticParams() {
  return [{ id: 'seo-home-business' }];
}

export default function Page({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-surface-muted">

      {/* ── Main content ── */}
      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <BreadcrumbNav />

        <h1 className="text-2xl sm:text-3xl font-bold text-content-primary leading-tight">
          Starting SEO as your Home Based Business
        </h1>

        <CourseLayoutClient courseId={params.id} />
      </main>
    </div>
  );
}
