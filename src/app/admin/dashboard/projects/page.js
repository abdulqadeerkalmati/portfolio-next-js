'use client';

import { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

export default function ProjectsManagement() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image_url: '',
    project_url: '',
    github_url: '',
    technologies: '',
    category: '',
    featured: 0,
    order_index: 0,
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/admin/projects');
      if (response.ok) {
        const data = await response.json();
        setProjects(data);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const url = editingProject 
        ? `/api/admin/projects/${editingProject.id}`
        : '/api/admin/projects';
      
      const method = editingProject ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        fetchProjects();
        resetForm();
      }
    } catch (error) {
      console.error('Error saving project:', error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      const response = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchProjects();
      }
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setFormData(project);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      image_url: '',
      project_url: '',
      github_url: '',
      technologies: '',
      category: '',
      featured: 0,
      order_index: 0,
    });
    setEditingProject(null);
    setShowForm(false);
  };

  if (isLoading) {
    return <div className="text-white">Loading...</div>;
  }

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
          <p className="text-gray-400">Manage your portfolio projects</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-gradient-to-r from-[#50B1A2] to-[#2B9F83] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#50B1A2]/50 transition-all duration-300 flex items-center gap-2"
        >
          <FaPlus />
          Add Project
        </button>
      </div>

      {showForm && (
        <div className="bg-[#2E303F] p-6 rounded-lg mb-8">
          <h2 className="text-xl font-bold text-white mb-4">
            {editingProject ? 'Edit Project' : 'Add New Project'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Project Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
              />
              <input
                type="text"
                placeholder="Category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
              />
            </div>
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
              className="w-full px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
            />
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Image URL"
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                className="px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
              />
              <input
                type="text"
                placeholder="Project URL"
                value={formData.project_url}
                onChange={(e) => setFormData({ ...formData, project_url: e.target.value })}
                className="px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="GitHub URL"
                value={formData.github_url}
                onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                className="px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
              />
              <input
                type="text"
                placeholder="Technologies (comma separated)"
                value={formData.technologies}
                onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                className="px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2]"
              />
            </div>
            <div className="flex gap-4 items-center">
              <label className="flex items-center text-white">
                <input
                  type="checkbox"
                  checked={formData.featured === 1}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked ? 1 : 0 })}
                  className="mr-2"
                />
                Featured
              </label>
              <input
                type="number"
                placeholder="Order"
                value={formData.order_index}
                onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) || 0 })}
                className="px-4 py-3 bg-[#141418] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#50B1A2] w-32"
              />
            </div>
            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-gradient-to-r from-[#50B1A2] to-[#2B9F83] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#50B1A2]/50 transition-all duration-300"
              >
                {editingProject ? 'Update' : 'Create'}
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

      <div className="grid gap-4">
        {projects.map((project) => (
          <div key={project.id} className="bg-[#2E303F] p-6 rounded-lg flex justify-between items-start">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-gray-400 mb-2">{project.description}</p>
              <div className="flex gap-2 flex-wrap">
                {project.technologies?.split(',').map((tech, i) => (
                  <span key={i} className="bg-[#141418] text-[#50B1A2] px-3 py-1 rounded-full text-xs">
                    {tech.trim()}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-2 ml-4">
              <button
                onClick={() => handleEdit(project)}
                className="text-[#50B1A2] hover:text-[#2B9F83] p-2"
              >
                <FaEdit />
              </button>
              <button
                onClick={() => handleDelete(project.id)}
                className="text-[#F43F5E] hover:text-red-600 p-2"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

