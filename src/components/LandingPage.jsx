import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Layout, Sparkles, Download, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="landing-container" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      {/* Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div className="glass" style={{ padding: '8px', borderRadius: '8px', display: 'flex' }}>
            <Sparkles size={24} color="var(--primary-color)" />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>ProGen AI</span>
        </div>
        <div>
          <Link to="/build" className="btn btn-primary">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginTop: '4rem', marginBottom: '8rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '20px', color: 'var(--primary-color)', fontWeight: '500', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
            <Sparkles size={16} /> AI-Powered Builder
          </div>
          <h1 style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '1.5rem', maxWidth: '800px' }}>
            Create Your <span className="text-gradient">Dream Resume</span> & Portfolio in Minutes
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: '1.6' }}>
            Describe your experience in plain English. Our AI will automatically format, polish, and generate a professional resume and portfolio website for you.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/build" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              Create My Resume <ArrowRight size={20} />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>Everything You Need</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          
          <motion.div 
            className="glass" 
            style={{ padding: '2rem' }}
            whileHover={{ y: -5 }}
          >
            <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <FileText size={24} color="var(--primary-color)" />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Smart Resume Generation</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Input your details naturally. Our AI formats it perfectly into a recruiter-approved modern template.</p>
          </motion.div>

          <motion.div 
            className="glass" 
            style={{ padding: '2rem' }}
            whileHover={{ y: -5 }}
          >
            <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Layout size={24} color="var(--accent-color)" />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Auto-Portfolio</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Instantly convert your resume into a stunning, responsive portfolio website to showcase your work.</p>
          </motion.div>

          <motion.div 
            className="glass" 
            style={{ padding: '2rem' }}
            whileHover={{ y: -5 }}
          >
            <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Download size={24} color="var(--success)" />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Export to PDF</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Download your beautiful resume as a perfectly formatted PDF, ready to submit for your dream job.</p>
          </motion.div>

        </div>
      </section>
    </div>
  );
};

export default LandingPage;
