import { getCurrentYear } from '@/lib/utils';
export async function Footer({ name }: { name: string }) {
  const year = await getCurrentYear();
  return (
    <footer className="border-t py-6 mt-12 bg-muted/20">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>
          © {year} {name}. All rights reserved.
        </p>
        <p>Powered by Sass Menu</p>
      </div>
    </footer>
  );
}
