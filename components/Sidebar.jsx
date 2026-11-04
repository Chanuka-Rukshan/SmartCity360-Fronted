"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, Map, AlertTriangle, Lightbulb, FileText } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Data Security (Part A)', href: '/', icon: Shield },
  { name: 'Smart Zones (Part B)', href: '/part-b', icon: Map },
  { name: 'Complaints (Part C)', href: '/part-c', icon: AlertTriangle },
  { name: 'Street Lights (Part D)', href: '/part-d', icon: Lightbulb },
  { name: 'City Policies (Part E)', href: '/part-e', icon: FileText },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 h-screen bg-slate-900 border-r border-slate-800 text-white flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-blue-500">
          SmartCity<span className="text-white">360</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">Admin Dashboard</p>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 p-3 rounded-lg transition ${
                isActive
                  ? 'bg-blue-600/20 text-blue-400 font-medium'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
