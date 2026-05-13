"use client";

import { AppProviders } from "@/app/providers/AppProviders";
import { DashboardPage } from "@/app/sections/dashboard/pages/DashboardPage";

export function DashboardDemoApp() {
  return (
    <AppProviders>
      <main className="min-h-screen bg-surface-page">
        <DashboardPage />
      </main>
    </AppProviders>
  );
}
