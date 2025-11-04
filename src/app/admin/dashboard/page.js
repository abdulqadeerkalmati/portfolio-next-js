'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaProjectDiagram, FaLightbulb, FaEnvelope, FaEye } from 'react-icons/fa';

export default function Dashboard() {
  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    messages: 0,
    unreadMessages: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/stats');
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const statCards = [
    {
      title: 'Total Projects',
      value: stats.projects,
      icon: FaProjectDiagram,
      color: 'from-[#50B1A2] to-[#2B9F83]',
      link: '/admin/dashboard/projects',
    },
    {
      title: 'Total Skills',
      value: stats.skills,
      icon: FaLightbulb,
      color: 'from-[#49B085] to-[#028D7F]',
      link: '/admin/dashboard/skills',
    },
    {
      title: 'Total Messages',
      value: stats.messages,
      icon: FaEnvelope,
      color: 'from-[#2B9F83] to-[#007B78]',
      link: '/admin/dashboard/messages',
    },
    {
      title: 'Unread Messages',
      value: stats.unreadMessages,
      icon: FaEye,
      color: 'from-[#F43F5E] to-[#dc2626]',
      link: '/admin/dashboard/messages',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome to your portfolio admin panel</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => (
          <Link
            key={index}
            href={card.link}
            className="bg-[#2E303F] p-6 rounded-lg hover:shadow-lg hover:shadow-[#50B1A2]/20 transition-all duration-300 transform hover:scale-105"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`bg-gradient-to-r ${card.color} p-3 rounded-lg`}>
                <card.icon className="text-white text-2xl" />
              </div>
            </div>
            <h3 className="text-gray-400 text-sm mb-1">{card.title}</h3>
            <p className="text-white text-3xl font-bold">{card.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-[#2E303F] p-6 rounded-lg">
          <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              href="/admin/dashboard/projects"
              className="block bg-[#141418] hover:bg-[#384249] p-4 rounded-lg text-white transition-colors duration-300"
            >
              Add New Project
            </Link>
            <Link
              href="/admin/dashboard/skills"
              className="block bg-[#141418] hover:bg-[#384249] p-4 rounded-lg text-white transition-colors duration-300"
            >
              Add New Skill
            </Link>
            <Link
              href="/admin/dashboard/settings"
              className="block bg-[#141418] hover:bg-[#384249] p-4 rounded-lg text-white transition-colors duration-300"
            >
              Update Settings
            </Link>
          </div>
        </div>

        <div className="bg-[#2E303F] p-6 rounded-lg">
          <h2 className="text-xl font-bold text-white mb-4">Portfolio Links</h2>
          <div className="space-y-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#141418] hover:bg-[#384249] p-4 rounded-lg text-white transition-colors duration-300"
            >
              View Live Portfolio →
            </a>
            <Link
              href="/admin/dashboard/hero"
              className="block bg-[#141418] hover:bg-[#384249] p-4 rounded-lg text-white transition-colors duration-300"
            >
              Edit Hero Section
            </Link>
            <Link
              href="/admin/dashboard/about"
              className="block bg-[#141418] hover:bg-[#384249] p-4 rounded-lg text-white transition-colors duration-300"
            >
              Edit About Section
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

