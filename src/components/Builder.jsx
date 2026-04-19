import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check, Eye, Download, Code } from 'lucide-react';
import { Link } from 'react-router-dom';
import ResumePreview from './ResumePreview';

const steps = [
  { id: 'personal', label: 'Personal Info' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills & Projects' }
];

const Builder = ({ resumeData, setResumeData }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPreviewMobile, setShowPreviewMobile] = useState(false);

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(c => c + 1);
  };

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep(c => c - 1);
  };

  const handleChange = (section, field, value) => {
    setResumeData(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const handleArrayChange = (section, index, field, value) => {
    setResumeData(prev => {
      const newArray = [...prev[section]];
      if (!newArray[index]) newArray[index] = {};
      newArray[index][field] = value;
      return { ...prev, [section]: newArray };
    });
  };

  const addArrayItem = (section) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], {}]
    }));
  };

  const renderFormStep = () => {
    switch (steps[currentStep].id) {
      case 'personal':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="mb-6">Personal Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input className="input-field" value={resumeData.personal.name || ''} onChange={(e) => handleChange('personal', 'name', e.target.value)} placeholder="John Doe" />
              </div>
              <div className="input-group">
                <label className="input-label">Job Title</label>
                <input className="input-field" value={resumeData.personal.title || ''} onChange={(e) => handleChange('personal', 'title', e.target.value)} placeholder="Software Engineer" />
              </div>
              <div className="input-group">
                <label className="input-label">Email</label>
                <input className="input-field" value={resumeData.personal.email || ''} onChange={(e) => handleChange('personal', 'email', e.target.value)} placeholder="john@example.com" />
              </div>
              <div className="input-group">
                <label className="input-label">Phone</label>
                <input className="input-field" value={resumeData.personal.phone || ''} onChange={(e) => handleChange('personal', 'phone', e.target.value)} placeholder="+1 234 567 890" />
              </div>
            </div>
            <div className="input-group mt-4">
              <label className="input-label">Location</label>
              <input className="input-field" value={resumeData.personal.location || ''} onChange={(e) => handleChange('personal', 'location', e.target.value)} placeholder="San Francisco, CA" />
            </div>
            <div className="input-group mt-4">
              <label className="input-label">Professional Summary (Plain English)</label>
              <textarea className="input-field" value={resumeData.personal.summary || ''} onChange={(e) => handleChange('personal', 'summary', e.target.value)} placeholder="Tell us about yourself. E.g., I am a passionate developer with 5 years of experience..." />
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>✨ AI will polish this for you later.</p>
            </div>
          </motion.div>
        );
      case 'experience':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div className="flex justify-between items-center mb-6">
              <h2>Work Experience</h2>
              <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.9rem' }} onClick={() => addArrayItem('experience')}>+ Add Role</button>
            </div>
            {resumeData.experience.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No experience added yet.</p>}
            {resumeData.experience.map((exp, index) => (
              <div key={index} className="glass-panel mb-6" style={{ padding: '1.5rem' }}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="input-group">
                    <label className="input-label">Company Name</label>
                    <input className="input-field" value={exp.company || ''} onChange={(e) => handleArrayChange('experience', index, 'company', e.target.value)} placeholder="Tech Inc." />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Role</label>
                    <input className="input-field" value={exp.role || ''} onChange={(e) => handleArrayChange('experience', index, 'role', e.target.value)} placeholder="Senior Developer" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Start Date</label>
                    <input className="input-field" value={exp.startDate || ''} onChange={(e) => handleArrayChange('experience', index, 'startDate', e.target.value)} placeholder="Jan 2020" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">End Date</label>
                    <input className="input-field" value={exp.endDate || ''} onChange={(e) => handleArrayChange('experience', index, 'endDate', e.target.value)} placeholder="Present" />
                  </div>
                </div>
                <div className="input-group mt-4">
                  <label className="input-label">What did you do? (Plain English)</label>
                  <textarea className="input-field" value={exp.description || ''} onChange={(e) => handleArrayChange('experience', index, 'description', e.target.value)} placeholder="I led a team of 5 and we built a new API that made things 50% faster..." />
                </div>
              </div>
            ))}
          </motion.div>
        );
      case 'education':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div className="flex justify-between items-center mb-6">
              <h2>Education</h2>
              <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.9rem' }} onClick={() => addArrayItem('education')}>+ Add Education</button>
            </div>
            {resumeData.education.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No education added yet.</p>}
            {resumeData.education.map((edu, index) => (
              <div key={index} className="glass-panel mb-6" style={{ padding: '1.5rem' }}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="input-group">
                    <label className="input-label">School / University</label>
                    <input className="input-field" value={edu.school || ''} onChange={(e) => handleArrayChange('education', index, 'school', e.target.value)} placeholder="State University" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Degree</label>
                    <input className="input-field" value={edu.degree || ''} onChange={(e) => handleArrayChange('education', index, 'degree', e.target.value)} placeholder="B.S. Computer Science" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Year / Duration</label>
                    <input className="input-field" value={edu.year || ''} onChange={(e) => handleArrayChange('education', index, 'year', e.target.value)} placeholder="2018 - 2022" />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        );
      case 'skills':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <h2 className="mb-6">Skills & Projects</h2>
            <div className="input-group mb-8">
              <label className="input-label">List your skills (comma separated)</label>
              <input className="input-field" value={resumeData.skills || ''} onChange={(e) => setResumeData({...resumeData, skills: e.target.value})} placeholder="JavaScript, React, Node.js, Python, Leadership..." />
            </div>
            
            <div className="flex justify-between items-center mb-4 mt-8">
              <h3>Projects</h3>
              <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.9rem' }} onClick={() => addArrayItem('projects')}>+ Add Project</button>
            </div>
            {resumeData.projects.length === 0 && <p style={{ color: 'var(--text-secondary)' }}>No projects added yet.</p>}
            {resumeData.projects.map((proj, index) => (
              <div key={index} className="glass-panel mb-6" style={{ padding: '1.5rem' }}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="input-group">
                    <label className="input-label">Project Name</label>
                    <input className="input-field" value={proj.title || ''} onChange={(e) => handleArrayChange('projects', index, 'title', e.target.value)} placeholder="E-commerce App" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Link (Optional)</label>
                    <input className="input-field" value={proj.link || ''} onChange={(e) => handleArrayChange('projects', index, 'link', e.target.value)} placeholder="github.com/..." />
                  </div>
                </div>
                <div className="input-group mt-4">
                  <label className="input-label">Project Description</label>
                  <textarea className="input-field" style={{ minHeight: '80px' }} value={proj.description || ''} onChange={(e) => handleArrayChange('projects', index, 'description', e.target.value)} placeholder="Built a fullstack app using..." />
                </div>
              </div>
            ))}
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Form Section */}
      <div style={{ flex: '1', display: showPreviewMobile ? 'none' : 'flex', flexDirection: 'column', height: '100%', borderRight: '1px solid var(--glass-border)', background: 'var(--bg-color)' }}>
        
        <header style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
            <ChevronLeft size={20} /> Back
          </Link>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-secondary md-hidden" onClick={() => setShowPreviewMobile(true)}>
              <Eye size={18} /> Preview
            </button>
          </div>
        </header>

        <div style={{ flex: '1', overflowY: 'auto', padding: '2rem' }}>
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            
            {/* Step Indicator */}
            <div className="step-indicator">
              {steps.map((step, idx) => (
                <div key={idx} className={`step-item ${idx < currentStep ? 'completed' : idx === currentStep ? 'active' : ''}`}>
                  {idx < currentStep ? <Check size={16} /> : idx + 1}
                </div>
              ))}
            </div>

            {/* Form Container */}
            <div className="glass" style={{ padding: '2rem' }}>
              <AnimatePresence mode="wait">
                {renderFormStep()}
              </AnimatePresence>
            </div>

            {/* Form Controls */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
              <button 
                className={`btn btn-secondary ${currentStep === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={handlePrev}
                disabled={currentStep === 0}
              >
                Previous
              </button>
              
              {currentStep < steps.length - 1 ? (
                <button className="btn btn-primary" onClick={handleNext}>
                  Next Step <ChevronRight size={18} />
                </button>
              ) : (
                <button className="btn btn-primary" style={{ background: 'var(--success)' }}>
                  Finish & Polish ✨
                </button>
              )}
            </div>
            
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div style={{ flex: '1', display: !showPreviewMobile && window.innerWidth < 768 ? 'none' : 'flex', flexDirection: 'column', height: '100%', background: '#e2e8f0' }}>
        <header style={{ padding: '1rem 2rem', background: 'var(--bg-color)', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Live Preview</h3>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {showPreviewMobile && (
              <button className="btn btn-secondary" onClick={() => setShowPreviewMobile(false)}>
                Edit Details
              </button>
            )}
            <Link to="/portfolio" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              <Code size={16} /> View Portfolio
            </Link>
          </div>
        </header>
        
        <div style={{ flex: '1', overflowY: 'auto', padding: '2rem', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
          <ResumePreview data={resumeData} />
        </div>
      </div>
    </div>
  );
};

export default Builder;
