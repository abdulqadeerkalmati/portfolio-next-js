'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes, FaCode } from 'react-icons/fa'; // Added FaCode icon for the logo
import { Button } from '@/components/ui/button'; // Assuming this component exists

// Define the offset for sticky header and smooth scrolling
const SCROLL_OFFSET = 80;

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    // State to track the currently visible section ID
    const [activeSection, setActiveSection] = useState('#home');

    const navLinks = [
        { href: '#home', label: 'Home' },
        { href: '#about', label: 'About' },
        { href: '#skills', label: 'Skills' },
        { href: '#projects', label: 'Projects' },
        { href: '#contact', label: 'Contact' },
    ];

    /**
     * 🚀 Effect 1: Handle Scroll to toggle header background
     */
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    /**
     * 🔎 Effect 2: Handle Active Section Highlighting using Intersection Observer
     */
    useEffect(() => {
        const observerOptions = {
            root: null,
            // The rootMargin is key: it tells the observer to trigger slightly *before* the section hits the top
            // of the viewport, minus the header height (e.g., -80px for a 80px header).
            rootMargin: `-${SCROLL_OFFSET}px 0px -50% 0px`,
            threshold: 0.1, // Start observing when 10% of the section is visible
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                // If a section is intersecting, set it as the active section
                if (entry.isIntersecting) {
                    setActiveSection(`#${entry.target.id}`);
                }
            });
        }, observerOptions);

        // Observe all sections defined in navLinks (must have corresponding IDs)
        navLinks.forEach((link) => {
            const element = document.querySelector(link.href);
            if (element) {
                observer.observe(element);
            }
        });

        return () => observer.disconnect();
    }, [navLinks]); // Re-run if navLinks array changes

    /**
     * Handles smooth scrolling to any element ID.
     */
    const handleNavClick = (e, href) => {
        e.preventDefault();
        setIsMobileMenuOpen(false); // Close mobile menu after click
        const element = document.querySelector(href);
        if (element) {
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - SCROLL_OFFSET;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 
            ${isScrolled
                    ? 'bg-white shadow-xl border-b border-gray-100' // Solid white on scroll
                    : 'bg-white backdrop-blur-md' // Slightly transparent/blur at top
                }`}
        >
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="group relative" onClick={(e) => handleNavClick(e, '#home')}>
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300 shadow-md">
                                <FaCode className="text-white text-xl" /> {/* Updated icon */}
                            </div>
                            <span className="text-2xl font-extrabold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">
                                Abdul Qadeer
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navLinks.map((link) => {
                            // Determine if the link is the currently active section
                            const isActive = activeSection === link.href;

                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className={`relative text-gray-600 hover:text-purple-600 transition-all duration-300 font-semibold px-4 py-2 rounded-full group 
                                    ${isActive ? 'text-purple-600' : ''}`} // Active link color
                                >
                                    {link.label}
                                    {/* Active link indicator - solid line */}
                                    <span className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-purple-600 transition-all duration-300 
                                        ${isActive ? 'w-3/4' : 'w-0 group-hover:w-3/4'}`}></span>
                                </a>
                            );
                        })}
                        <div className="w-px h-6 bg-gray-300 mx-2"></div>
                        <Button
                            onClick={(e) => handleNavClick(e, '#contact')}
                            className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white 
                            shadow-md hover:shadow-lg hover:shadow-purple-600/50 transition-all duration-300 
                            transform hover:scale-[1.02] rounded-full font-bold" // Enhanced CTA button
                        >
                            Get In Touch
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden text-gray-800 text-2xl p-2 rounded-full hover:bg-gray-100 transition-all duration-300"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                <div
                    className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out 
                    ${isMobileMenuOpen ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0'}`}
                >
                    <div className="pt-4 space-y-2 border-t border-gray-200">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href;
                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className={`block text-gray-800 hover:text-purple-600 hover:bg-gray-50 transition-all duration-300 font-medium px-4 py-3 rounded-lg 
                                        ${isActive ? 'text-purple-600 bg-gray-100' : ''}`}
                                >
                                    {link.label}
                                </a>
                            );
                        })}
                        <Button
                            onClick={(e) => handleNavClick(e, '#contact')}
                            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md hover:shadow-lg hover:shadow-purple-600/50 transition-all duration-300 mt-2"
                        >
                            Get In Touch
                        </Button>
                    </div>
                </div>
            </nav>
        </header>
    );
}