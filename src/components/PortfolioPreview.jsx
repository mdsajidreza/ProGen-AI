import { motion } from 'framer-motion';
import { ChevronLeft, Mail, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const PortfolioPreview = ({ data }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', color: '#f8fafc', overflowX: 'hidden' }}>
      
      {/* Navigation */}
      <nav style={{ padding: '1.5rem 2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.25rem', fontFamily: 'var(--font-heading)' }}>
          {data.personal.name ? `${data.personal.name}.` : 'Portfolio.'}
        </div>
        <Link to="/build" className="btn btn-secondary" style={{ padding: '6px 16px', fontSize: '0.9rem' }}>
          <ChevronLeft size={16} /> Back to Builder
        </Link>
      </nav>

      <motion.div 
        className="portfolio-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Hero Section */}
        <section className="portfolio-section" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <motion.div variants={itemVariants} style={{ maxWidth: '800px' }}>
            <h1 style={{ fontSize: '4.5rem', lineHeight: '1.1', marginBottom: '1rem' }}>
              Hi, I'm <span className="text-gradient">{data.personal.name || 'Your Name'}</span>
            </h1>
            <h2 style={{ fontSize: '2rem', color: 'var(--text-secondary)', fontWeight: '500', marginBottom: '2rem' }}>
              {data.personal.title || 'Your Professional Title'}
            </h2>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: '#cbd5e1', marginBottom: '2.5rem', maxWidth: '600px' }}>
              {data.personal.summary || 'A brief introduction about who you are and what you do. Fill this out in the builder to see it appear here.'}
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {data.personal.email && (
                <a href={`mailto:${data.personal.email}`} className="btn btn-primary">
                  <Mail size={18} /> Contact Me
                </a>
              )}
            </div>
          </motion.div>
        </section>

        {/* Experience Section */}
        {data.experience && data.experience.length > 0 && (
          <section className="portfolio-section">
            <motion.h2 variants={itemVariants} style={{ fontSize: '2.5rem', marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
              Work Experience
            </motion.h2>
            <div style={{ display: 'grid', gap: '2rem' }}>
              {data.experience.map((exp, idx) => (
                <motion.div key={idx} variants={itemVariants} className="glass-panel" style={{ padding: '2rem', borderLeft: '4px solid var(--primary-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: '1.5rem' }}>{exp.role}</h3>
                    <span style={{ color: 'var(--text-secondary)' }}>{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <div style={{ fontSize: '1.1rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>{exp.company}</div>
                  <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Projects Section */}
        {data.projects && data.projects.length > 0 && (
          <section className="portfolio-section">
            <motion.h2 variants={itemVariants} style={{ fontSize: '2.5rem', marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
              Featured Projects
            </motion.h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
              {data.projects.map((proj, idx) => (
                <motion.div key={idx} variants={itemVariants} className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{proj.title}</h3>
                  <p style={{ color: '#cbd5e1', lineHeight: '1.6', flex: 1, marginBottom: '1.5rem' }}>{proj.description}</p>
                  {proj.link && (
                    <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-color)', fontWeight: '500' }}>
                      View Project <ExternalLink size={16} />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Skills Section */}
        {data.skills && (
          <section className="portfolio-section">
            <motion.h2 variants={itemVariants} style={{ fontSize: '2.5rem', marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
              Skills & Expertise
            </motion.h2>
            <motion.div variants={itemVariants} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {data.skills.split(',').map((skill, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: '0.75rem 1.5rem', fontSize: '1.1rem' }}>
                  {skill.trim()}
                </div>
              ))}
            </motion.div>
          </section>
        )}
      </motion.div>
    </div>
  );
};

export default PortfolioPreview;
