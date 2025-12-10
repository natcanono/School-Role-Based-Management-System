import { useState } from 'react';
import AdminNavbar from './AdminNavbar';

export default function AdminLayout({ children }) {
  return (
    <div className="flex h-screen bg-slate-100">
      <AdminNavbar />
      <main className="flex-1 overflow-auto">
        <div className="p-4 md:p-8 pt-20 md:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}
