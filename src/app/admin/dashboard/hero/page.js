'use client';

import { useState, useEffect } from 'react';
import { FaSave } from 'react-icons/fa';

export default function HeroManagement() {
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    cta_text: '',
    cta_link: '',
    background_image: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchHero();
  }, []);

  const fetchHero = async () => {
    try {
      const response = await fetch('/api/admin/hero');
      if (response.ok) {
        const data = await response.json();
        if (data) {
          setFormData(data);
        }
      }
    } catch (error) {
      console.error('Error fetching hero:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('/api/admin/hero', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Hero section updated successfully!' });
      } else {
        setStatus({ type: 'error', message: 'Failed to update hero section' });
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
        <h1 className="text-3xl font-bold text-white mb-2">Hero Section</h1>
        <p className="text-gray-400">Manage your hero section content</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-[#2E303F] p-6 rounded-lg">
          <div className="space-y-4">
            <div>
              <label className="block text-white mb-2 font-medium">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="Hi, I'm John Doe"
              />
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">Subtitle</label>
              <input
                type="text"
                name="subtitle"
                value={formData.subtitle}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="Full Stack Developer"
              />
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="I create amazing web applications..."
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white mb-2 font-medium">CTA Button Text</label>
                <input
                  type="text"
                  name="cta_text"
                  value={formData.cta_text}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                  placeholder="View My Work"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">CTA Button Link</label>
                <input
                  type="text"
                  name="cta_link"
                  value={formData.cta_link}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                  placeholder="#projects"
                />
              </div>
            </div>
            <div>
              <label className="block text-white mb-2 font-medium">Background Image URL</label>
              <input
                type="text"
                name="background_image"
                value={formData.background_image}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
                placeholder="/hero-bg.jpg"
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
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}

