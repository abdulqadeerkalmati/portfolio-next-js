'use client';

import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

export default function SkillsManagement() {
  const [skills, setSkills] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    icon: '',
    proficiency: 80,
    order_index: 0,
  });

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await fetch('/api/admin/skills');
      if (response.ok) {
        const data = await response.json();
        setSkills(data);
      }
    } catch (error) {
      console.error('Error fetching skills:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const url = editingSkill 
        ? `/api/admin/skills/${editingSkill.id}`
        : '/api/admin/skills';
      
      const method = editingSkill ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        fetchSkills();
        resetForm();
      }
    } catch (error) {
      console.error('Error saving skill:', error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this skill?')) return;

    try {
      const response = await fetch(`/api/admin/skills/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchSkills();
      }
    } catch (error) {
      console.error('Error deleting skill:', error);
    }
  };

  const handleEdit = (skill) => {
    setEditingSkill(skill);
    setFormData(skill);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      icon: '',
      proficiency: 80,
      order_index: 0,
    });
    setEditingSkill(null);
    setShowForm(false);
  };

  if (isLoading) {
    return <div className="text-white">Loading...</div>;
  }

  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {});

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Skills</h1>
          <p className="text-gray-400">Manage your skills</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-gradient-to-r from-[#50B1A2] to-[#2B9F83] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#50B1A2]/50 transition-all duration-300 flex items-center gap-2"
        >
          <FaPlus />
          Add Skill
        </button>
      </div>

      {showForm && (
        <div className="bg-[#2E303F] p-6 rounded-lg mb-8">
          <h2 className="text-xl font-bold text-white mb-4">
            {editingSkill ? 'Edit Skill' : 'Add New Skill'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Skill Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
              />
              <input
                type="text"
                placeholder="Category (e.g., Frontend, Backend)"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
              />
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Icon (e.g., FaReact, SiNodedotjs)"
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
              />
              <input
                type="number"
                placeholder="Proficiency (0-100)"
                value={formData.proficiency}
                onChange={(e) => setFormData({ ...formData, proficiency: parseInt(e.target.value) || 0 })}
                min="0"
                max="100"
                className="px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
              />
              <input
                type="number"
                placeholder="Order"
                value={formData.order_index}
                onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) || 0 })}
                className="px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
              />
            </div>
            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-gradient-to-r from-[#50B1A2] to-[#2B9F83] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#50B1A2]/50 transition-all duration-300"
              >
                {editingSkill ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-[#384249] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#2E303F] transition-all duration-300"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-6">
        {Object.entries(groupedSkills).map(([category, categorySkills]) => (
          <div key={category} className="bg-[#2E303F] p-6 rounded-lg">
            <h3 className="text-xl font-bold text-white mb-4">{category}</h3>
            <div className="grid gap-4">
              {categorySkills.map((skill) => (
                <div key={skill.id} className="bg-[#141418] p-4 rounded-lg flex justify-between items-center">
                  <div className="flex-1">
                    <h4 className="text-white font-semibold">{skill.name}</h4>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-gray-400 text-sm">Icon: {skill.icon}</span>
                      <span className="text-[#50B1A2] text-sm">{skill.proficiency}%</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(skill)}
                      className="text-[#50B1A2] hover:text-[#2B9F83] p-2"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(skill.id)}
                      className="text-[#F43F5E] hover:text-red-600 p-2"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

