'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function About({ data }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="about" className="py-24 bg-gradient-to-br from-[#f8fafc] to-[#f1f5f9]" ref={ref}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-[#6c5ce7] text-lg md:text-xl font-semibold mb-2">
                        {data?.subtitle || 'Get to know me'}
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-gray-800">
                        {data?.title || 'About Me'}
                    </h3>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        {data?.image_url ? (
                            <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-2xl">
                                <Image
                                    src={data.image_url}
                                    alt="About"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </div>
                        ) : (
                            <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-2xl bg-gradient-to-br from-[#a8a8ff] to-[#6c5ce7] flex items-center justify-center neon-glow">
                                <span className="text-white text-6xl font-bold">👨‍💻</span>
                            </div>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-gray-700"
                    >
                        <p className="text-lg leading-relaxed mb-6">
                            {data?.description || 'I\'m a passionate full-stack developer with expertise in modern web technologies. I love creating beautiful, functional, and user-friendly applications that solve real-world problems.'}
                        </p> <br />
                        {/* <p className="text-lg leading-relaxed mb-6">
                            With years of experience in web development, I specialize in building scalable applications using the latest technologies and best practices.
                        </p> */}
                        <div className="flex flex-wrap gap-4 mt-8">
                            <div className="glass px-6 py-3 rounded-lg">
                                <p className="text-[#6c5ce7] text-3xl font-bold">5+</p>
                                <p className="text-sm text-gray-600">Years Experience</p>
                            </div>
                            <div className="glass px-6 py-3 rounded-lg">
                                <p className="text-[#6c5ce7] text-3xl font-bold">50+</p>
                                <p className="text-sm text-gray-600">Projects Completed</p>
                            </div>
                            <div className="glass px-6 py-3 rounded-lg">
                                <p className="text-[#6c5ce7] text-3xl font-bold">30+</p>
                                <p className="text-sm text-gray-600">Happy Clients</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

