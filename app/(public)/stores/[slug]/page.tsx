import { List } from '@/features/public/components/menu-list';
import { getStoreBySlug } from '@/features/public/queries';
import { Header } from '@/features/public/components/store-header';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Footer } from '@/features/public/components/store-footer';
interface PageProps {
  params: Promise<{ slug: string }>;
}
const Content = async ({ params }: PageProps) => {
  const { slug } = await params;
  const data = await getStoreBySlug(slug);
  if (!data) notFound();
  return (
    <section className="flex min-h-screen flex-col space-y-6">
      <Header name={data.name} logoUrl={data.logoUrl} />
      <div className="flex-1">
        <List data={data.menuItems} />
      </div>
      <Footer name={data.name} />
    </section>
  );
};

export default function Page({ params }: PageProps) {
  return (
    <main>
      <Suspense>
        <Content params={params} />
      </Suspense>
    </main>
  );
}
