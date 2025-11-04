'use client';

import { motion } from 'framer-motion';
import { FaArrowDown, FaCodeBranch } from 'react-icons/fa';

const SCROLL_OFFSET = 80;

export default function Hero({ data }) {

    const handleSmoothScroll = (targetId, e) => {
        e.preventDefault();
        const element = document.querySelector(targetId);

        if (element) {
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - SCROLL_OFFSET;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    const ctaLink = data?.cta_link || '#projects';

    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center relative bg-gray-900 overflow-hidden text-white shadow-2xl"
        >
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute w-96 h-96 bg-[#8a2be2] opacity-10 rounded-full blur-[70px] -top-48 -left-48 animate-spin-slow"></div>
                <div className="absolute w-96 h-96 bg-[#00ffff] opacity-8 rounded-full blur-[70px] -bottom-48 -right-48 animate-pulse-slow delay-1000"></div>
                <div className="absolute w-64 h-64 bg-[#ff69b4] opacity-5 rounded-full blur-[50px] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse-slow delay-500"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center p-12 backdrop-blur-sm bg-black/20 rounded-xl shadow-2xl"> {/* Added subtle glass effect */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-transparent pt-2 bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 text-xl md:text-2xl font-medium mb-4 tracking-widest uppercase">
                            {data?.subtitle || 'Hi, I\'m a Developer'}
                        </h2>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300 mb-6"
                    >
                        {data?.title || 'FULL STACK DEVELOPER'}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 font-light"
                    >
                        {data?.description || 'I build exceptional digital experiences that make people\'s lives easier.'}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <a
                            href={ctaLink}
                            onClick={(e) => handleSmoothScroll(ctaLink, e)}
                            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-500 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl shadow-purple-600/30 transition-all duration-300 transform hover:scale-105 hover:from-purple-700 hover:to-blue-600 ring-2 ring-transparent hover:ring-white/50"
                        >
                            <FaCodeBranch className="text-xl" />
                            <span>{data?.cta_text || 'View My Work'}</span>
                        </a>
                    </motion.div>

                    {/* Scroll Down Arrow - Updated to use the new general function */}
                    {/* <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="mt-16"
                    >
                        <a
                            href="#about"
                            onClick={(e) => handleSmoothScroll('#about', e)}
                            className="inline-block text-cyan-400 p-2 rounded-full border-2 border-cyan-400 
                            hover:text-white hover:border-white transition duration-300 
                            animate-bounce"
                        >
                            <FaArrowDown className="text-2xl" />
                        </a>
                    </motion.div> */}
                </div>
            </div>
        </section>
    );
}
