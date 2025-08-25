'use client';

import React from 'react';
import { AdminHeader } from '../admin-header';
import { AdminSidebar } from '../admin-sidebar';
import { DashboardOverview } from '../dashboard-overview';

export function AdminDashboard() {
  return (
    <div className="flex h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex-1 flex flex-col">
        <AdminHeader />
        <main className="flex-1 overflow-auto p-6">
          <DashboardOverview />
        </main>
      </div>
    </div>
  );
}