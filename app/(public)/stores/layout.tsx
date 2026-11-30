export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="w-full flex-1 mx-auto max-w-7xl px-4 py-6">
        {children}
      </main>
    </div>
  );
}
