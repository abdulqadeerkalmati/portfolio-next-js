'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import * as FaIcons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';

export default function Skills({ skills }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [activeCategory, setActiveCategory] = useState(0);

    const getIcon = (iconName) => {
        const Icon = FaIcons[iconName] || SiIcons[iconName];
        return Icon ? <Icon className="text-4xl" /> : null;
    };

    const groupedSkills = skills.reduce((acc, skill) => {
        const category = skill.category || 'Other';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(skill);
        return acc;
    }, {});

    // Sort categories alphabetically and capitalize first letter
    const sortedCategories = Object.keys(groupedSkills).sort();
    const capitalizedCategories = sortedCategories.reduce((acc, category) => {
        acc[category.charAt(0).toUpperCase() + category.slice(1).toLowerCase()] = groupedSkills[category];
        return acc;
    }, {});

    return (
        <section id="skills" className="py-24 bg-gray-900 text-white" ref={ref}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-transparent pt-2 bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 text-lg md:text-xl font-semibold mb-2">
                        What I Do
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-white">
                        My Skills
                    </h3>
                </motion.div>

                {/* Category Tabs */}
                <div className="flex justify-center mb-12">
                    <div className="flex bg-gray-800 rounded-full p-1 shadow-lg">
                        {Object.keys(capitalizedCategories).map((category, index) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(index)}
                                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeCategory === index
                                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-md'
                                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Skills Carousel */}
                <div className="relative overflow-hidden">
                    <motion.div
                        className="flex transition-transform duration-500 ease-in-out"
                        style={{ transform: `translateX(-${activeCategory * 100}%)` }}
                    >
                        {Object.entries(capitalizedCategories).map(([category, categorySkills], categoryIndex) => (
                            <div key={category} className="w-full flex-shrink-0">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={isInView && activeCategory === categoryIndex ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                    transition={{ duration: 0.6 }}
                                    className="text-center"
                                >
                                    <h4 className="text-2xl font-bold text-white mb-8">{category} Skills</h4>
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
                                        {categorySkills.map((skill, index) => (
                                            <motion.div
                                                key={skill.id}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={isInView && activeCategory === categoryIndex ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                                className="glass p-6 rounded-xl text-center hover:border-[#6c5ce7] transition-all duration-300 hover:shadow-lg hover:shadow-[#6c5ce7]/20 group neon-glow flex flex-col items-center justify-center min-h-[120px]"
                                            >
                                                <div className="text-[#6c5ce7] mb-3 flex justify-center group-hover:scale-110 transition-transform duration-300">
                                                    {getIcon(skill.icon)}
                                                </div>
                                                <h5 className="text-white font-semibold text-sm">{skill.name}</h5>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

