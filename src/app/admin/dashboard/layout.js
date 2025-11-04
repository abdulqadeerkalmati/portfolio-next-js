'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaHome, FaCog, FaProjectDiagram, FaLightbulb, FaEnvelope, FaSignOutAlt, FaUser } from 'react-icons/fa';

export default function AdminLayout({ children }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#141418]">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    router.push('/admin/login');
    return null;
  }

  const menuItems = [
    { href: '/admin/dashboard', icon: FaHome, label: 'Dashboard' },
    { href: '/admin/dashboard/hero', icon: FaUser, label: 'Hero Section' },
    { href: '/admin/dashboard/about', icon: FaUser, label: 'About' },
    { href: '/admin/dashboard/skills', icon: FaLightbulb, label: 'Skills' },
    { href: '/admin/dashboard/projects', icon: FaProjectDiagram, label: 'Projects' },
    { href: '/admin/dashboard/messages', icon: FaEnvelope, label: 'Messages' },
    { href: '/admin/dashboard/settings', icon: FaCog, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-[#141418] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#2E303F] min-h-screen p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold gradient-text">Admin Panel</h1>
          <p className="text-gray-400 text-sm mt-1">{session?.user?.email}</p>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 text-gray-300 hover:text-white hover:bg-[#384249] px-4 py-3 rounded-lg transition-all duration-300"
            >
              <item.icon />
              <span>{item.label}</span>
            </Link>
          ))}

          <button
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            className="flex items-center gap-3 text-gray-300 hover:text-white hover:bg-[#384249] px-4 py-3 rounded-lg transition-all duration-300 w-full"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

