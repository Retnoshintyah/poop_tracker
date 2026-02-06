'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { RecentLogs } from '@/components/dashboard/RecentLogs';
import { Plus, History, Settings } from 'lucide-react';
import InstallPWA from '@/components/nav/InstallPWA';

export default function Home() {
  return (
    <main className="container mx-auto max-w-lg min-h-screen p-4 pb-24 space-y-8 relative">
      {/* Header */}
      <header className="flex items-center justify-between py-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Poop Tracker</h1>
          <p className="text-muted-foreground text-sm">Track your gut health</p>
        </div>
        <Button variant="ghost" size="icon" asChild>
          <Link href="/history">
            <History className="h-5 w-5" />
          </Link>
        </Button>
      </header>

      {/* Quick Stats / Highlights could go here */}

      {/* Recent Logs Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Logs</h2>
          <Button variant="link" size="sm" asChild>
            <Link href="/history">View All</Link>
          </Button>
        </div>
        <RecentLogs />
      </section>

      {/* Floating Action Button (Main CTA) */}
      <div className="fixed bottom-6 right-6 z-40">
        <Button
          size="icon"
          className="h-14 w-14 rounded-full shadow-lg"
          asChild
        >
          <Link href="/log">
            <Plus className="h-6 w-6" />
          </Link>
        </Button>
      </div>

      <InstallPWA />
    </main>
  );
}
