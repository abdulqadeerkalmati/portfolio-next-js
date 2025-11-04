const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(process.cwd(), 'portfolio.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize database schema
function initDatabase() {
    // Admin table
    db.exec(`
    CREATE TABLE IF NOT EXISTS admin (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

    // Settings table
    db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      site_title TEXT,
      site_description TEXT,
      logo_url TEXT,
      resume_url TEXT,
      smtp_host TEXT,
      smtp_port INTEGER,
      smtp_user TEXT,
      smtp_password TEXT,
      smtp_from_email TEXT,
      smtp_from_name TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

    // About section table
    db.exec(`
    CREATE TABLE IF NOT EXISTS about (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      subtitle TEXT,
      description TEXT,
      image_url TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

    // Hero section table
    db.exec(`
    CREATE TABLE IF NOT EXISTS hero (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      subtitle TEXT,
      description TEXT,
      cta_text TEXT,
      cta_link TEXT,
      background_image TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

    // Skills table
    db.exec(`
    CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT,
      icon TEXT,
      proficiency INTEGER DEFAULT 0,
      order_index INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

    // Projects table
    db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      image_url TEXT,
      project_url TEXT,
      github_url TEXT,
      technologies TEXT,
      category TEXT,
      featured INTEGER DEFAULT 0,
      order_index INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

    // Contact messages table
    db.exec(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT,
      message TEXT NOT NULL,
      read_status INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

    // Social links table
    db.exec(`
    CREATE TABLE IF NOT EXISTS social_links (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      platform TEXT NOT NULL,
      url TEXT NOT NULL,
      icon TEXT,
      order_index INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

    console.log('Database initialized successfully');
}

// Helper functions
const dbHelpers = {
    // Admin
    getAdmin: () => {
        return db.prepare('SELECT * FROM admin LIMIT 1').get();
    },

    createAdmin: (email, hashedPassword) => {
        return db.prepare('INSERT INTO admin (email, password) VALUES (?, ?)').run(email, hashedPassword);
    },

    updateAdminPassword: (email, hashedPassword) => {
        return db.prepare('UPDATE admin SET password = ? WHERE email = ?').run(hashedPassword, email);
    },

    // Settings
    getSettings: () => {
        return db.prepare('SELECT * FROM settings LIMIT 1').get();
    },

    updateSettings: (settings) => {
        const existing = db.prepare('SELECT id FROM settings LIMIT 1').get();
        if (existing) {
            return db.prepare(`
        UPDATE settings SET 
          site_title = ?,
          site_description = ?,
          logo_url = ?,
          resume_url = ?,
          smtp_host = ?,
          smtp_port = ?,
          smtp_user = ?,
          smtp_password = ?,
          smtp_from_email = ?,
          smtp_from_name = ?,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `).run(
                settings.site_title,
                settings.site_description,
                settings.logo_url,
                settings.resume_url,
                settings.smtp_host,
                settings.smtp_port,
                settings.smtp_user,
                settings.smtp_password,
                settings.smtp_from_email,
                settings.smtp_from_name,
                existing.id
            );
        } else {
            return db.prepare(`
        INSERT INTO settings (
          site_title, site_description, logo_url, resume_url,
          smtp_host, smtp_port, smtp_user, smtp_password,
          smtp_from_email, smtp_from_name
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
                settings.site_title,
                settings.site_description,
                settings.logo_url,
                settings.resume_url,
                settings.smtp_host,
                settings.smtp_port,
                settings.smtp_user,
                settings.smtp_password,
                settings.smtp_from_email,
                settings.smtp_from_name
            );
        }
    },

    // Hero
    getHero: () => {
        return db.prepare('SELECT * FROM hero LIMIT 1').get();
    },

    updateHero: (hero) => {
        const existing = db.prepare('SELECT id FROM hero LIMIT 1').get();
        if (existing) {
            return db.prepare(`
        UPDATE hero SET 
          title = ?, subtitle = ?, description = ?,
          cta_text = ?, cta_link = ?, background_image = ?,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `).run(hero.title, hero.subtitle, hero.description, hero.cta_text, hero.cta_link, hero.background_image, existing.id);
        } else {
            return db.prepare(`
        INSERT INTO hero (title, subtitle, description, cta_text, cta_link, background_image)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(hero.title, hero.subtitle, hero.description, hero.cta_text, hero.cta_link, hero.background_image);
        }
    },

    // About
    getAbout: () => {
        return db.prepare('SELECT * FROM about LIMIT 1').get();
    },

    updateAbout: (about) => {
        const existing = db.prepare('SELECT id FROM about LIMIT 1').get();
        if (existing) {
            return db.prepare(`
        UPDATE about SET 
          title = ?, subtitle = ?, description = ?, image_url = ?,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `).run(about.title, about.subtitle, about.description, about.image_url, existing.id);
        } else {
            return db.prepare(`
        INSERT INTO about (title, subtitle, description, image_url)
        VALUES (?, ?, ?, ?)
      `).run(about.title, about.subtitle, about.description, about.image_url);
        }
    },

    // Skills
    getAllSkills: () => {
        return db.prepare('SELECT * FROM skills ORDER BY order_index ASC').all();
    },

    createSkill: (skill) => {
        return db.prepare(`
      INSERT INTO skills (name, category, icon, proficiency, order_index)
      VALUES (?, ?, ?, ?, ?)
    `).run(skill.name, skill.category, skill.icon, skill.proficiency, skill.order_index);
    },

    updateSkill: (id, skill) => {
        return db.prepare(`
      UPDATE skills SET name = ?, category = ?, icon = ?, proficiency = ?, order_index = ?
      WHERE id = ?
    `).run(skill.name, skill.category, skill.icon, skill.proficiency, skill.order_index, id);
    },

    deleteSkill: (id) => {
        return db.prepare('DELETE FROM skills WHERE id = ?').run(id);
    },

    // Projects
    getAllProjects: () => {
        return db.prepare('SELECT * FROM projects ORDER BY order_index ASC').all();
    },

    createProject: (project) => {
        return db.prepare(`
      INSERT INTO projects (title, description, image_url, project_url, github_url, technologies, category, featured, order_index)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
            project.title, project.description, project.image_url, project.project_url,
            project.github_url, project.technologies, project.category, project.featured, project.order_index
        );
    },

    updateProject: (id, project) => {
        return db.prepare(`
      UPDATE projects SET 
        title = ?, description = ?, image_url = ?, project_url = ?,
        github_url = ?, technologies = ?, category = ?, featured = ?, order_index = ?
      WHERE id = ?
    `).run(
            project.title, project.description, project.image_url, project.project_url,
            project.github_url, project.technologies, project.category, project.featured, project.order_index, id
        );
    },

    deleteProject: (id) => {
        return db.prepare('DELETE FROM projects WHERE id = ?').run(id);
    },

    // Contact Messages
    getAllMessages: () => {
        return db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC').all();
    },

    createMessage: (message) => {
        return db.prepare(`
      INSERT INTO contact_messages (name, email, subject, message)
      VALUES (?, ?, ?, ?)
    `).run(message.name, message.email, message.subject, message.message);
    },

    markMessageAsRead: (id) => {
        return db.prepare('UPDATE contact_messages SET read_status = 1 WHERE id = ?').run(id);
    },

    updateMessage: (id, data) => {
        return db.prepare('UPDATE contact_messages SET read_status = ? WHERE id = ?').run(data.read_status, id);
    },

    deleteMessage: (id) => {
        return db.prepare('DELETE FROM contact_messages WHERE id = ?').run(id);
    },

    // Social Links
    getAllSocialLinks: () => {
        return db.prepare('SELECT * FROM social_links ORDER BY order_index ASC').all();
    },

    createSocialLink: (link) => {
        return db.prepare(`
      INSERT INTO social_links (platform, url, icon, order_index)
      VALUES (?, ?, ?, ?)
    `).run(link.platform, link.url, link.icon, link.order_index);
    },

    updateSocialLink: (id, link) => {
        return db.prepare(`
      UPDATE social_links SET platform = ?, url = ?, icon = ?, order_index = ?
      WHERE id = ?
    `).run(link.platform, link.url, link.icon, link.order_index, id);
    },

    deleteSocialLink: (id) => {
        return db.prepare('DELETE FROM social_links WHERE id = ?').run(id);
    },
};

module.exports = { db, initDatabase, dbHelpers };

