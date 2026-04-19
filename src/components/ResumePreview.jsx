import { useRef } from 'react';
import html2pdf from 'html2pdf.js';
import { Download } from 'lucide-react';

const ResumePreview = ({ data }) => {
  const resumeRef = useRef();

  const handleDownloadPdf = () => {
    const element = resumeRef.current;
    const opt = {
      margin:       0,
      filename:     `${data.personal.name || 'Resume'}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    
    html2pdf().set(opt).from(element).save();
  };

  return (
    <div style={{ position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <button 
        onClick={handleDownloadPdf}
        className="btn btn-primary"
        style={{ 
          position: 'absolute', 
          top: '-15px', 
          right: '0', 
          zIndex: 10,
          padding: '8px 16px',
          fontSize: '0.9rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}
      >
        <Download size={16} /> Download PDF
      </button>
      
      <div 
        className="resume-preview-container template-modern animate-fade-in" 
        ref={resumeRef}
      >
        <div className="resume-header">
          <h1 className="resume-name">{data.personal.name || 'Your Name'}</h1>
          {data.personal.title && <div className="resume-title">{data.personal.title}</div>}
          
          <div className="resume-contact">
            {data.personal.email && <span>{data.personal.email}</span>}
            {data.personal.email && data.personal.phone && <span>•</span>}
            {data.personal.phone && <span>{data.personal.phone}</span>}
            {(data.personal.email || data.personal.phone) && data.personal.location && <span>•</span>}
            {data.personal.location && <span>{data.personal.location}</span>}
          </div>
        </div>

        {data.personal.summary && (
          <div style={{ marginBottom: '24px' }}>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.6', color: '#333' }}>
              {data.personal.summary}
            </p>
          </div>
        )}

        {data.experience && data.experience.length > 0 && (
          <div>
            <h2 className="section-title">Experience</h2>
            {data.experience.map((exp, idx) => (
              <div key={idx} className="experience-item">
                <div className="experience-header">
                  <div className="experience-title">{exp.role || 'Role Title'}</div>
                  <div className="experience-date">
                    {exp.startDate || 'Start'} - {exp.endDate || 'End'}
                  </div>
                </div>
                <div className="experience-company">{exp.company || 'Company Name'}</div>
                {exp.description && (
                  <div className="experience-desc">
                    {exp.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {data.education && data.education.length > 0 && (
          <div>
            <h2 className="section-title">Education</h2>
            {data.education.map((edu, idx) => (
              <div key={idx} className="experience-item">
                <div className="experience-header">
                  <div className="experience-title">{edu.degree || 'Degree'}</div>
                  <div className="experience-date">{edu.year || 'Year'}</div>
                </div>
                <div className="experience-company" style={{ color: '#555' }}>{edu.school || 'School Name'}</div>
              </div>
            ))}
          </div>
        )}

        {data.skills && (
          <div>
            <h2 className="section-title">Skills</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {data.skills.split(',').map((skill, idx) => (
                <span key={idx} style={{ 
                  background: '#f1f5f9', 
                  color: '#334155', 
                  padding: '4px 12px', 
                  borderRadius: '16px', 
                  fontSize: '0.85rem',
                  fontWeight: '500'
                }}>
                  {skill.trim()}
                </span>
              ))}
            </div>
          </div>
        )}

        {data.projects && data.projects.length > 0 && (
          <div>
            <h2 className="section-title">Projects</h2>
            {data.projects.map((proj, idx) => (
              <div key={idx} className="experience-item">
                <div className="experience-header" style={{ marginBottom: '4px' }}>
                  <div className="experience-title">{proj.title || 'Project Name'}</div>
                  {proj.link && (
                    <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noreferrer" style={{ fontSize: '0.85rem', color: 'var(--primary-color)' }}>
                      {proj.link}
                    </a>
                  )}
                </div>
                {proj.description && (
                  <div className="experience-desc">
                    {proj.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumePreview;
