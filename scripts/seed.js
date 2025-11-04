const bcrypt = require('bcryptjs');
const { initDatabase, dbHelpers } = require('../src/lib/db');

async function seed() {
    console.log('Starting database seeding...');

    // Initialize database
    initDatabase();

    // Create admin user
    const adminEmail = 'admin@portfolio.com';
    const adminPassword = 'admin123'; // Change this in production!
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    try {
        dbHelpers.createAdmin(adminEmail, hashedPassword);
        console.log('✓ Admin user created');
        console.log(`  Email: ${adminEmail}`);
        console.log(`  Password: ${adminPassword}`);
    } catch (error) {
        console.log('✓ Admin user already exists');
    }

    // Seed settings
    try {
        dbHelpers.updateSettings({
            site_title: 'My Portfolio',
            site_description: 'Full Stack Developer Portfolio',
            logo_url: '/logo.png',
            resume_url: '/resume.pdf',
            smtp_host: '',
            smtp_port: 587,
            smtp_user: '',
            smtp_password: '',
            smtp_from_email: '',
            smtp_from_name: 'Portfolio Contact',
        });
        console.log('✓ Settings initialized');
    } catch (error) {
        console.error('Error seeding settings:', error);
    }

    // Seed hero section
    try {
        dbHelpers.updateHero({
            title: 'Full Stack Developer',
            subtitle: 'Hi, I\'m John Doe',
            description: 'I build exceptional digital experiences that make people\'s lives easier.',
            cta_text: 'View My Work',
            cta_link: '#projects',
            background_image: '',
        });
        console.log('✓ Hero section initialized');
    } catch (error) {
        console.error('Error seeding hero:', error);
    }

    // Seed about section
    try {
        dbHelpers.updateAbout({
            title: 'About Me',
            subtitle: 'Get to know me',
            description: 'I\'m a passionate full-stack developer with expertise in modern web technologies. I love creating beautiful, functional, and user-friendly applications that solve real-world problems.',
            image_url: '/about-image.jpg',
        });
        console.log('✓ About section initialized');
    } catch (error) {
        console.error('Error seeding about:', error);
    }

    // Seed skills
    const skills = [
        { name: 'React', category: 'Frontend', icon: 'FaReact', proficiency: 90, order_index: 1 },
        { name: 'Next.js', category: 'Frontend', icon: 'SiNextdotjs', proficiency: 85, order_index: 2 },
        { name: 'JavaScript', category: 'Frontend', icon: 'FaJs', proficiency: 95, order_index: 3 },
        { name: 'TypeScript', category: 'Frontend', icon: 'SiTypescript', proficiency: 80, order_index: 4 },
        { name: 'Tailwind CSS', category: 'Frontend', icon: 'SiTailwindcss', proficiency: 90, order_index: 5 },
        { name: 'Node.js', category: 'Backend', icon: 'FaNode', proficiency: 85, order_index: 6 },
        { name: 'Express', category: 'Backend', icon: 'SiExpress', proficiency: 80, order_index: 7 },
        { name: 'MongoDB', category: 'Database', icon: 'SiMongodb', proficiency: 75, order_index: 8 },
        { name: 'PostgreSQL', category: 'Database', icon: 'SiPostgresql', proficiency: 70, order_index: 9 },
        { name: 'Git', category: 'Tools', icon: 'FaGit', proficiency: 90, order_index: 10 },
    ];

    try {
        skills.forEach(skill => {
            dbHelpers.createSkill(skill);
        });
        console.log(`✓ ${skills.length} skills added`);
    } catch (error) {
        console.log('✓ Skills already exist');
    }

    // Seed projects
    const projects = [
        {
            title: 'E-Commerce Platform',
            description: 'A full-featured e-commerce platform with payment integration, product management, and user authentication.',
            image_url: '/projects/ecommerce.jpg',
            project_url: 'https://example.com',
            github_url: 'https://github.com/example',
            technologies: 'React, Node.js, MongoDB, Stripe',
            category: 'Web Application',
            featured: 1,
            order_index: 1,
        },
        {
            title: 'Task Management App',
            description: 'A collaborative task management application with real-time updates and team collaboration features.',
            image_url: '/projects/taskapp.jpg',
            project_url: 'https://example.com',
            github_url: 'https://github.com/example',
            technologies: 'Next.js, TypeScript, PostgreSQL, Socket.io',
            category: 'Web Application',
            featured: 1,
            order_index: 2,
        },
        {
            title: 'Portfolio Website',
            description: 'A modern portfolio website with admin panel and content management system.',
            image_url: '/projects/portfolio.jpg',
            project_url: 'https://example.com',
            github_url: 'https://github.com/example',
            technologies: 'Next.js, SQLite, Tailwind CSS',
            category: 'Website',
            featured: 0,
            order_index: 3,
        },
    ];

    try {
        projects.forEach(project => {
            dbHelpers.createProject(project);
        });
        console.log(`✓ ${projects.length} projects added`);
    } catch (error) {
        console.log('✓ Projects already exist');
    }

    // Seed social links
    const socialLinks = [
        { platform: 'GitHub', url: 'https://github.com/yourusername', icon: 'FaGithub', order_index: 1 },
        { platform: 'LinkedIn', url: 'https://linkedin.com/in/yourusername', icon: 'FaLinkedin', order_index: 2 },
        { platform: 'Twitter', url: 'https://twitter.com/yourusername', icon: 'FaTwitter', order_index: 3 },
        { platform: 'Email', url: 'mailto:your@email.com', icon: 'FaEnvelope', order_index: 4 },
    ];

    try {
        socialLinks.forEach(link => {
            dbHelpers.createSocialLink(link);
        });
        console.log(`✓ ${socialLinks.length} social links added`);
    } catch (error) {
        console.log('✓ Social links already exist');
    }

    console.log('\n✅ Database seeding completed!');
    console.log('\n📝 Admin Credentials:');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${adminPassword}`);
    console.log('\n⚠️  Please change the admin password after first login!\n');
}

seed().catch(console.error);

