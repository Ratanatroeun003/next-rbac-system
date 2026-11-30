// app/about/page.tsx
import { Store, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="w-full max-w-5xl mx-auto p-6 space-y-12 py-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight">
          About Sass Menu
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Connecting local flavors with food lovers. We provide a seamless
          platform for stores to manage their menus and for customers to enjoy
          the best local meals.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
        <div className="flex flex-col items-center text-center space-y-3 p-6 border rounded-2xl bg-card">
          <div className="p-3 bg-primary/10 text-primary rounded-full">
            <Store className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold">For Stores</h3>
          <p className="text-sm text-muted-foreground">
            Empowering local businesses to go digital with ease.
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-3 p-6 border rounded-2xl bg-card">
          <div className="p-3 bg-primary/10 text-primary rounded-full">
            <HeartHandshake className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold">For Customers</h3>
          <p className="text-sm text-muted-foreground">
            Discovering and ordering your favorite local dishes.
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-3 p-6 border rounded-2xl bg-card">
          <div className="p-3 bg-primary/10 text-primary rounded-full">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold">Trust & Security</h3>
          <p className="text-sm text-muted-foreground">
            Safe transactions and reliable service guaranteed.
          </p>
        </div>
      </div>
    </div>
  );
}
