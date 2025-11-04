'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useMemo } from 'react';
import Image from 'next/image';
import { FaGithub, FaExternalLinkAlt, FaSearch } from 'react-icons/fa';

export default function Projects({ projects }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [activeFilter, setActiveFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    // Get unique categories
    const categories = useMemo(() => {
        const cats = ['All', ...new Set(projects.map(project => project.category))];
        return cats;
    }, [projects]);

    // Filter projects based on category and search
    const filteredProjects = useMemo(() => {
        return projects.filter(project => {
            const matchesCategory = activeFilter === 'All' || project.category === activeFilter;
            const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                project.technologies?.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [projects, activeFilter, searchTerm]);

    return (
        <section id="projects" className="py-20 bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0] overflow-x-hidden" ref={ref}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-[#6c5ce7] text-lg md:text-xl font-semibold mb-2">
                        My Work
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-gray-800">
                        Featured Projects
                    </h3>
                </motion.div>

                {/* Filter and Search Controls */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-12"
                >
                    {/* Search Bar */}
                    <div className="max-w-md mx-auto mb-8">
                        <div className="relative">
                            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search projects..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 glass text-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6c5ce7] focus:border-transparent transition-all duration-300"
                            />
                        </div>
                    </div>

                    {/* Category Filters */}
                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveFilter(category)}
                                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeFilter === category
                                    ? 'bg-[#6c5ce7] text-white shadow-lg'
                                    : 'bg-white text-gray-700 hover:bg-[#6c5ce7] hover:text-white shadow-md border border-gray-200'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.length > 0 ? (
                        filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 50 }}
                                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="glass rounded-lg overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#6c5ce7]/20 transition-all duration-300 group neon-glow"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    {project.image_url ? (
                                        <Image
                                            src={project.image_url}
                                            alt={project.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            className="object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-[#6c5ce7] to-[#4c3bcc] flex items-center justify-center">
                                            <span className="text-white text-4xl">📱</span>
                                        </div>
                                    )}
                                    {project.featured === 1 && (
                                        <div className="absolute top-4 right-4 bg-[#ef4444] text-white px-3 py-1 rounded-full text-sm font-semibold">
                                            Featured
                                        </div>
                                    )}
                                </div>

                                <div className="p-6">
                                    <div className="mb-2">
                                        <span className="text-[#6c5ce7] text-sm font-semibold">
                                            {project.category}
                                        </span>
                                    </div>
                                    <h4 className="text-xl font-bold text-gray-800 mb-3">
                                        {project.title}
                                    </h4>
                                    <p className="text-gray-600 mb-4 line-clamp-3">
                                        {project.description}
                                    </p>

                                    <div className="mb-4">
                                        <div className="flex flex-wrap gap-2">
                                            {project.technologies?.split(',').map((tech, i) => (
                                                <span
                                                    key={i}
                                                    className="bg-[#f8fafc] text-[#6c5ce7] px-3 py-1 rounded-full text-xs border border-[#6c5ce7]/30"
                                                >
                                                    {tech.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        {project.github_url && (
                                            <a
                                                href={project.github_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-gray-800 hover:text-[#6c5ce7] transition-colors duration-300"
                                            >
                                                <FaGithub className="text-xl" />
                                                <span className="text-sm">Code</span>
                                            </a>
                                        )}
                                        {project.project_url && (
                                            <a
                                                href={project.project_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-gray-800 hover:text-[#6c5ce7] transition-colors duration-300"
                                            >
                                                <FaExternalLinkAlt className="text-xl" />
                                                <span className="text-sm">Live Demo</span>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="col-span-full text-center py-12"
                        >
                            <div className="text-gray-400 text-6xl mb-4">🔍</div>
                            <h4 className="text-xl font-semibold text-gray-600 mb-2">No projects found</h4>
                            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
                        </motion.div>
                    )}
                </div>
            </div>
        </section>
    );
}

