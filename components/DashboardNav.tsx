'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Code2, LogOut } from 'lucide-react';

export default function DashboardNav({ user }: { user: any }) {
  const pathname = usePathname();

  return (
    <nav className="bg-slate-800 border-b border-slate-700">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <Code2 className="h-6 w-6 text-primary-500" />
              <span className="text-xl font-bold text-white">InterviewPrep</span>
            </Link>
            
            <div className="flex space-x-4">
              <NavLink href="/dashboard" active={pathname === '/dashboard'}>
                Dashboard
              </NavLink>
              <NavLink href="/problems" active={pathname?.startsWith('/problems')}>
                Problems
              </NavLink>
              <NavLink href="/dashboard/progress" active={pathname === '/dashboard/progress'}>
                Progress
              </NavLink>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-white">{user?.name}</p>
              <p className="text-xs text-gray-400">{user?.email}</p>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              title="Sign out"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, active, children }: { href: string; active?: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={`px-3 py-2 rounded-lg transition-colors ${
        active
          ? 'bg-primary-600 text-white'
          : 'text-gray-300 hover:text-white hover:bg-slate-700'
      }`}
    >
      {children}
    </Link>
  );
}
