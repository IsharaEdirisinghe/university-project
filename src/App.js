import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { Bell, UserCircle, Link as LinkIcon, Mail, Building2, UploadCloud, ArrowLeft } from 'lucide-react';
import './App.css';

// --- MOCK DB ---
const MOCK_DB = {
  jobs: {
    '1': {
      id: '1',
      title: 'UX/UI Designer',
      department: 'Campus Tech Department',
      location: 'Main Campus, Anytown',
      tags: ['Full-time', 'Internship', 'On-Campus'],
      description: "The Campus Tech Department is seeking a talented and passionate UX/UI Designer to join our team. This role is crucial in shaping the digital experiences for students, faculty, and staff.",
      responsibilities: ["Collaborate with product managers.", "Execute all visual design stages.", "Create wireframes and user flows.", "Conduct user research."],
      requirements: ["Currently enrolled in Design or CS degree.", "Strong portfolio showcasing UX/UI design.", "Proficiency in Figma or Sketch."],
      preferredSkills: ["Experience with HTML, CSS.", "Knowledge of accessibility (WCAG)."],
      deadline: "December 31, 2024",
      salary: "$20 - $25 / hour",
      hours: "15-20 hours",
      locationType: "On-site"
    }
  }
};

// --- COMPONENT 1: Job Details Page ---
const JobDetailsPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    // Simulate Fetch
    setTimeout(() => { setJob(MOCK_DB.jobs['1']); }, 300);
  }, [id]);

  if (!job) return <div className="container" style={{padding:'50px'}}>Loading...</div>;

  const getTagClass = (tag) => {
    if (tag === 'Full-time') return 'tag full-time';
    if (tag === 'Internship') return 'tag internship';
    return 'tag on-campus';
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="container">
        {/* Breadcrumbs */}
        <div className="breadcrumbs">
          <Link to="/">Home</Link> / <Link to="/jobs">Job Listings</Link> / <span>{job.title}</span>
        </div>

        <div className="job-layout">
          {/* Left Column */}
          <div className="left-column">
            <div className="card">
              <div className="job-header-top">
                <div>
                  <h1 className="job-title">{job.title}</h1>
                  <p className="job-meta">{job.department} - {job.location}</p>
                  <div className="tags-container">
                    {job.tags.map(tag => <span key={tag} className={getTagClass(tag)}>{tag}</span>)}
                  </div>
                </div>
                <div className="action-buttons">
                  <button className="btn-secondary">Edit</button>
                  <button className="btn-secondary">Delete</button>
                </div>
              </div>
            </div>

            <div className="card">
              <h2 className="section-title" style={{marginTop:0}}>Job Description</h2>
              <p className="description-text">{job.description}</p>
              <h2 className="section-title">Responsibilities</h2>
              <ul>{job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}</ul>
              <h2 className="section-title">Qualifications</h2>
              <h3 className="section-title" style={{fontSize:'16px'}}>Requirements</h3>
              <ul>{job.requirements.map((r, i) => <li key={i}>{r}</li>)}</ul>
            </div>
          </div>

          {/* Right Column */}
          <div className="right-column">
            <div className="card">
              {/* --- LINK TO APPLY PAGE --- */}
              <Link to={`/jobs/${id}/apply`} className="apply-btn">
                Apply Now
              </Link>
              
              <div className="job-summary-row">
                <span className="summary-label">Deadline:</span><span className="summary-value">{job.deadline}</span>
              </div>
              <div className="job-summary-row">
                <span className="summary-label">Salary:</span><span className="summary-value">{job.salary}</span>
              </div>
              <div className="job-summary-row">
                <span className="summary-label">Location:</span><span className="summary-value">{job.locationType}</span>
              </div>
              <div className="share-section">
                Share this job:
                <div className="icon-circle"><LinkIcon size={16}/></div>
                <div className="icon-circle"><Mail size={16}/></div>
              </div>
            </div>

            <div className="card">
              <h3 className="section-title" style={{marginTop:0}}>About the Department</h3>
              <div className="dept-header">
                <div className="dept-icon"><Building2 size={24}/></div>
                <div>
                   <div style={{fontWeight:700, marginBottom:'4px'}}>Campus Tech Dept</div>
                   <a href="#" className="dept-link">View Profile</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- COMPONENT 2: Apply Page (New Interface) ---
const ApplyPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [jobTitle, setJobTitle] = useState("Loading...");

  // Optional: Fetch job title just to show "Applying for X"
  useEffect(() => {
     // Simulate fetch
     setTimeout(() => setJobTitle("UX/UI Designer"), 200); 
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Application Submitted Successfully!");
    navigate(`/jobs/${id}`); // Go back to job page
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="container apply-container">
        
        <Link to={`/jobs/${id}`} style={{display:'flex', alignItems:'center', gap:'5px', textDecoration:'none', color:'#666', marginBottom:'20px'}}>
           <ArrowLeft size={16}/> Back to Job Details
        </Link>

        <div className="card">
          <h1 style={{fontSize:'24px', marginBottom:'10px'}}>Apply for {jobTitle}</h1>
          <p style={{color:'#666', marginBottom:'30px'}}>Please fill out the form below and upload your CV.</p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" placeholder="John Doe" required />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" placeholder="john@student.university.edu" required />
            </div>

            <div className="form-group">
              <label className="form-label">Upload CV / Resume (PDF or Docx)</label>
              <div className="file-upload-box">
                <UploadCloud size={32} color="#9ca3af" />
                <p style={{margin:'10px 0 0', fontSize:'14px', color:'#4b5563'}}>
                  Click to upload or drag and drop
                </p>
                {/* --- INPUT TYPE FILE --- */}
                <input type="file" className="file-input-hidden" accept=".pdf,.doc,.docx" required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Cover Letter (Optional)</label>
              <textarea className="form-input" rows="4" placeholder="Tell us why you're a good fit..."></textarea>
            </div>

            <button type="submit" className="submit-btn">Submit Application</button>
          </form>
        </div>
      </div>
    </div>
  );
};

// --- COMPONENT 3: Job Listing (Simplified) ---
const JobListingPage = () => {
  return (
    <div className="container" style={{marginTop:'40px'}}>
      <Navbar />
      <h1>Available Jobs</h1>
      <Link to="/jobs/1" style={{display:'block', padding:'20px', background:'white', border:'1px solid #ddd', borderRadius:'8px', textDecoration:'none', marginTop:'20px'}}>
        <h3 style={{color:'#2563eb', margin:0}}>UX/UI Designer</h3>
        <span style={{color:'#666'}}>Click to view details</span>
      </Link>
    </div>
  );
};

// --- HELPER COMPONENT: Navbar ---
const Navbar = () => (
  <nav className="navbar">
    <div className="nav-left">
      <div className="logo"><div className="logo-icon"></div> Campus Job Board</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/jobs" className="active">Job Listings</Link>
        <Link to="/companies">Companies</Link>
      </div>
    </div>
    <div className="nav-right">
      <Bell size={20} />
      <UserCircle size={32} color="#9ca3af" />
    </div>
  </nav>
);

// --- MAIN APP (Routing) ---
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<JobListingPage />} />
        <Route path="/jobs" element={<JobListingPage />} />
        <Route path="/jobs/:id" element={<JobDetailsPage />} />
        {/* NEW ROUTE FOR APPLY PAGE */}
        <Route path="/jobs/:id/apply" element={<ApplyPage />} />
      </Routes>
    </Router>
  );
}

export default App;