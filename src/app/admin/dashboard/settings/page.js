'use client';

import { useState, useEffect } from 'react';
import { FaSave } from 'react-icons/fa';

export default function Settings() {
  const [formData, setFormData] = useState({
    site_title: '',
    site_description: '',
    logo_url: '',
    resume_url: '',
    smtp_host: '',
    smtp_port: 587,
    smtp_user: '',
    smtp_password: '',
    smtp_from_email: '',
    smtp_from_name: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/admin/settings');
      if (response.ok) {
        const data = await response.json();
        if (data) {
          setFormData(data);
        }
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'smtp_port' ? parseInt(value) || 587 : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Settings saved successfully!' });
      } else {
        setStatus({ type: 'error', message: 'Failed to save settings' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'An error occurred' });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div className="text-white">Loading...</div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your portfolio settings and SMTP configuration</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* General Settings */}
        <div className="bg-[#2E303F] p-6 rounded-lg">
          <h2 className="text-xl font-bold text-white mb-4">General Settings</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white mb-2 font-medium">Site Title</label>
              <input
                type="text"
                name="site_title"
                value={formData.site_title}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="My Portfolio"
              />
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">Site Description</label>
              <input
                type="text"
                name="site_description"
                value={formData.site_description}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="Full Stack Developer Portfolio"
              />
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">Logo URL</label>
              <input
                type="text"
                name="logo_url"
                value={formData.logo_url}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="/logo.png"
              />
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">Resume URL</label>
              <input
                type="text"
                name="resume_url"
                value={formData.resume_url}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="/resume.pdf"
              />
            </div>
          </div>
        </div>

        {/* SMTP Settings */}
        <div className="bg-[#2E303F] p-6 rounded-lg">
          <h2 className="text-xl font-bold text-white mb-4">SMTP Configuration</h2>
          <p className="text-gray-400 mb-4 text-sm">Configure email settings for contact form notifications</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white mb-2 font-medium">SMTP Host</label>
              <input
                type="text"
                name="smtp_host"
                value={formData.smtp_host}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="smtp.gmail.com"
              />
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">SMTP Port</label>
              <input
                type="number"
                name="smtp_port"
                value={formData.smtp_port}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="587"
              />
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">SMTP Username</label>
              <input
                type="text"
                name="smtp_user"
                value={formData.smtp_user}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">SMTP Password</label>
              <input
                type="password"
                name="smtp_password"
                value={formData.smtp_password}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">From Email</label>
              <input
                type="email"
                name="smtp_from_email"
                value={formData.smtp_from_email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="noreply@portfolio.com"
              />
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">From Name</label>
              <input
                type="text"
                name="smtp_from_name"
                value={formData.smtp_from_name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="Portfolio Contact"
              />
            </div>
          </div>
        </div>

        {status.message && (
          <div
            className={`p-4 rounded-lg ${
              status.type === 'success'
                ? 'bg-[#D9F1E8] text-[#2E303F]'
                : 'bg-[#F43F5E] text-white'
            }`}
          >
            {status.message}
          </div>
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="bg-gradient-to-r from-[#50B1A2] to-[#2B9F83] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#50B1A2]/50 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <FaSave />
          {isSaving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}

