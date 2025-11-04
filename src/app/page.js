import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { dbHelpers } from '@/lib/db';

export default function Home() {
    // Fetch data server-side
    const hero = dbHelpers.getHero();
    const about = dbHelpers.getAbout();
    const skills = dbHelpers.getAllSkills();
    const projects = dbHelpers.getAllProjects();
    const socialLinks = dbHelpers.getAllSocialLinks();
    const settings = dbHelpers.getSettings();

    return (
        <main className="min-h-screen">
            <Header />
            <Hero data={hero} />
            <About data={about} />
            <Skills skills={skills} />
            <Projects projects={projects} />
            <Contact />
            <Footer socialLinks={socialLinks} settings={settings} />
        </main>
    );
}
