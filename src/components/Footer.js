'use client';

import * as FaIcons from 'react-icons/fa';

// Define the offset for smooth scrolling
const SCROLL_OFFSET = 80;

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

export default function Footer({ socialLinks, settings }) {
    const getIcon = (iconName) => {
        const Icon = FaIcons[iconName];
        return Icon ? <Icon className="text-2xl" /> : null;
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0] text-gray-800 pt-12 pb-6">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-6 md:mb-0">
                        <h3 className="text-2xl font-bold mb-2">
                            {settings?.site_title || 'Portfolio'}
                        </h3>
                        <p className="text-gray-600 text-sm">
                            {settings?.site_description || 'Full Stack Developer Portfolio'}
                        </p>
                    </div>

                    {/* <div className="flex flex-wrap justify-center gap-6 mb-6 md:mb-0">
                        {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                onClick={(e) => handleSmoothScroll(`#${link.toLowerCase()}`, e)}
                                className="text-gray-600 hover:text-[#6c5ce7] transition-colors duration-300 text-sm font-medium"
                            >
                                {link}
                            </a>
                        ))}
                    </div> */}

                    <div className="flex gap-4">
                        {socialLinks?.slice(0, 4).map((link) => (
                            <a
                                key={link.id}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#6c5ce7] transition-all duration-300 shadow-md hover:shadow-lg border border-gray-200"
                            >
                                {getIcon(link.icon)}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="border-t border-gray-300 mt-8 pt-8 text-center">
                    <p className="text-gray-600 text-sm">
                        © {currentYear} {settings?.site_title || 'Portfolio'}. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

