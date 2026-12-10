import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Briefcase,
  MapPin,
  Clock,
  Phone,
  MessageSquare,
  Mail,
  User,
  Tag,
  ShieldCheck,
  CheckCircle2,
  Loader2,
  Award,
  GraduationCap,
  Truck,
  Layers,
  Sparkles,
  IndianRupee,
  Plus,
  X,
  FileText,
  ArrowRight,
  ArrowLeft,
  Eye,
  Check,
  Building2,
  TrendingUp,
  Star,
  CheckCircle,
  Menu,
  Upload
} from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageSelector from '@/components/LanguageSelector';
import { SocialLinksInputs } from '@/components/SocialLinksBar';

// Sector-specific skills dictionary for universal coverage
const SECTOR_SKILLS_MAP = {
  'IT & Software Development': [
    'Web Development', 'React / Node.js', 'Python', 'Java', 'SQL / Database',
    'UI / UX Design', 'QA & Software Testing', 'IT Desktop Support', 'Cloud / DevOps', 'Data Analysis'
  ],
  'Retail, Counter & Supermarket': [
    'Store Cashier', 'POS Billing System', 'Customer Service', 'Stock Replenishment',
    'Merchandising', 'Barcode Scanning', 'Store Supervisor', 'Counter Sales'
  ],
  'Accounting, Finance & Tally': [
    'Tally ERP / Prime', 'GST Filing & Compliance', 'MS Excel / Advanced Excel',
    'Bookkeeping', 'Invoicing & Billing', 'Payroll Processing', 'Accounts Payable', 'Audit Support'
  ],
  'Sales, Marketing & BD': [
    'Field Sales', 'B2B Sales', 'Lead Generation', 'Cold Calling / Telecalling',
    'Digital Marketing', 'Client Relationship', 'Product Demonstration', 'Negotiation'
  ],
  'Logistics, Transport & Drivers': [
    'Commercial Driver (HMV)', 'Light Vehicle Driver (LMV)', 'Delivery Executive',
    'Route Optimization', 'Two Wheeler Courier', 'Forklift Operator', 'Loading / Dispatch'
  ],
  'Warehouse & Inventory Helper': [
    'Warehouse Helper', 'Inventory Auditing', 'Loading & Unloading', 'Packing & Dispatch',
    'Store Keeper', 'Material Handling', 'Order Picking'
  ],
  'Healthcare, Nursing & Pharmacy': [
    'Pharmacy Dispensing', 'Registered Nurse', 'Lab Technician', 'Patient Care',
    'Medical Billing', 'Clinic Reception', 'First Aid & CPR'
  ],
  'Hospitality, Chef & Food Service': [
    'Chef / Cook', 'Kitchen Helper', 'Food Preparation', 'Waiter / Table Service',
    'Barista', 'Hotel Front Desk', 'Housekeeping & Sanitization'
  ],
  'Technical, Electrical & Maintenance': [
    'Licensed Electrician', 'Plumber', 'HVAC / AC Technician', 'CCTV & Security Systems',
    'Appliance Repair', 'Machine Maintenance', 'Wiring & Panel Work'
  ],
  'Office Administration & HR': [
    'Office Assistant', 'Data Entry Operator', 'Front Office Receptionist', 'HR Support',
    'Document Archiving', 'Email & Calendar Management', 'Security Staff'
  ],
  'Education, Teaching & Training': [
    'School Teacher', 'Subject Tutor (Maths / Science)', 'Spoken English Trainer',
    'Computer Instructor', 'Daycare / Nursery Staff', 'Curriculum Planning'
  ],
  'Manufacturing & Machine Operations': [
    'Machine Operator', 'CNC Machine Operator', 'Welder / Fabricator', 'Quality Inspector',
    'Assembly Line Worker', 'Industrial Safety'
  ],
  'Construction & Engineering Trades': [
    'Site Supervisor', 'Masonry & Concrete', 'Carpentry', 'Painting & Finishing',
    'Civil Draughtsman / AutoCAD', 'Scaffolding'
  ],
  'Creative, Design & Media': [
    'Graphic Design (Photoshop / Canva)', 'Video Editing (Premiere / CapCut)', 'Content Writing',
    'Social Media Management', 'Photography & Lighting'
  ],
  'Other / General Work': [
    'Customer Support', 'General Helper', 'Operations Executive', 'Facility Management', 'Team Lead'
  ]
};

const SECTORS = Object.keys(SECTOR_SKILLS_MAP);

const STEPS = [
  { id: 0, label: 'Role & Industry', subtitle: 'Target job title & sector' },
  { id: 1, label: 'Skills & Tools', subtitle: 'Your key competencies' },
  { id: 2, label: 'Experience & Salary', subtitle: 'Background & pay grade' },
  { id: 3, label: 'Location & Contact', subtitle: 'City, area & contact details' },
  { id: 4, label: 'Review & Publish', subtitle: 'Final recruiter preview' }
];

const CareerSetup = () => {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [sameAsPhone, setSameAsPhone] = useState(true);

  // Form State
  const [fullName, setFullName] = useState('');
  const [selectedSector, setSelectedSector] = useState('Retail, Counter & Supermarket');
  const [jobTitle, setJobTitle] = useState('');
  const [skills, setSkills] = useState([]);
  const [customSkill, setCustomSkill] = useState('');
  const [experience, setExperience] = useState('1 - 2 Years');
  const [qualification, setQualification] = useState("Bachelor's Degree (Any)");
  const [drivingLicense, setDrivingLicense] = useState('None / Not Required');
  const [currentSalary, setCurrentSalary] = useState('');
  const [expectedSalary, setExpectedSalary] = useState('');
  const [employmentType, setEmploymentType] = useState('Full-time');
  const [city, setCity] = useState('');
  const [currentArea, setCurrentArea] = useState('');
  const [pincode, setPincode] = useState('');
  const [availability, setAvailability] = useState('Immediate');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [aadhaarProofUrl, setAadhaarProofUrl] = useState('');
  const [aadhaarProofName, setAadhaarProofName] = useState('');
  const [uploadingAadhaar, setUploadingAadhaar] = useState(false);
  const [aadhaarError, setAadhaarError] = useState('');
  const [socialLinks, setSocialLinks] = useState({ youtube: '', facebook: '', instagram: '', linkedin: '', whatsapp: '' });
  const [isAvailableForHire, setIsAvailableForHire] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/directory/my-profile`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        const data = await res.json();
        const cp = data.careerProfile || {};
        setFullName(cp.fullName || data.fullName || '');
        setPhone(cp.contactPhone || data.phone || '');
        setWhatsapp(cp.whatsappNumber || data.phone || '');
        setEmail(cp.email || data.email || '');

        if (cp.jobCategory) {
          const matchSector = SECTORS.find(s => s.toLowerCase() === cp.jobCategory.toLowerCase());
          if (matchSector) {
            setSelectedSector(matchSector);
          } else {
            setJobTitle(cp.jobCategory);
          }
        }
        if (cp.skills?.length) setSkills(cp.skills);
        if (cp.experience) setExperience(cp.experience);
        if (cp.qualification) setQualification(cp.qualification);
        if (cp.drivingLicense) setDrivingLicense(cp.drivingLicense);
        if (cp.currentSalary) setCurrentSalary(cp.currentSalary);
        if (cp.expectedSalary) setExpectedSalary(cp.expectedSalary);
        if (cp.aadhaarNumber) setAadhaarNumber(cp.aadhaarNumber);
        if (cp.aadhaarProofUrl) setAadhaarProofUrl(cp.aadhaarProofUrl);
        if (cp.aadhaarProofName) setAadhaarProofName(cp.aadhaarProofName);
        if (cp.city) setCity(cp.city);
        if (cp.currentArea) setCurrentArea(cp.currentArea);
        if (cp.pincode) setPincode(cp.pincode);
        if (cp.availability) setAvailability(cp.availability);
        if (cp.employmentType) setEmploymentType(cp.employmentType);
        if (cp.bio) setBio(cp.bio);
        setSocialLinks(cp.socialLinks || data.socialLinks || { youtube: '', facebook: '', instagram: '', linkedin: '', whatsapp: '' });
      } else {
        navigate('/login');
      }
    } catch (err) {
      console.error('Error loading career profile:', err);
    } finally {
      setFetching(false);
    }
  };

  const toggleSkill = (skill) => {
    if (skills.includes(skill)) {
      setSkills(skills.filter(s => s !== skill));
    } else {
      setSkills([...skills, skill]);
    }
  };

  const addCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
      setCustomSkill('');
    }
  };

  const handleAadhaarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 20 * 1024 * 1024) {
      setAadhaarError('Aadhaar proof file size must be under 20MB.');
      return;
    }

    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'application/pdf'];
    if (!allowed.includes(file.type.toLowerCase())) {
      setAadhaarError('Please upload a valid image (PNG, JPG, WEBP) or PDF.');
      return;
    }

    setAadhaarError('');
    setUploadingAadhaar(true);
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('proof', file);

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/directory/upload-aadhaar-proof`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      const data = await res.json();
      if (!res.ok) {
        setAadhaarError(data.message || 'Failed to upload Aadhaar proof');
      } else {
        setAadhaarProofUrl(data.fileUrl);
        setAadhaarProofName(data.originalName || file.name);
      }
    } catch (err) {
      setAadhaarError('Network error uploading Aadhaar proof.');
    } finally {
      setUploadingAadhaar(false);
    }
  };

  // Step Validation
  const validateStep = (stepIdx) => {
    setError('');
    if (stepIdx === 0) {
      if (!fullName.trim()) {
        setError('Please enter your full legal name to proceed.');
        return false;
      }
      if (aadhaarNumber.trim() && !/^[0-9]{12}$/.test(aadhaarNumber.replace(/\D/g, ''))) {
        setError('Invalid Aadhaar Card Number. Must be exactly 12 digits.');
        return false;
      }
    } else if (stepIdx === 1) {
      if (skills.length === 0) {
        // Warning or nudge, but allow if user has none yet
      }
    } else if (stepIdx === 3) {
      if (!city.trim()) {
        setError('Please enter your current city to proceed.');
        return false;
      }
    }
    return true;
  };

  const scrollContentToTop = () => {
    const el = document.getElementById('career-form-scroll');
    if (el) el.scrollTo({ top: 0, behavior: 'smooth' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(STEPS.length - 1, prev + 1));
      scrollContentToTop();
    }
  };

  const handleBack = () => {
    setError('');
    setCurrentStep(prev => Math.max(0, prev - 1));
    scrollContentToTop();
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError('');

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      setCurrentStep(0);
      return;
    }

    if (!city.trim()) {
      setError('Please enter your current city.');
      setCurrentStep(3);
      return;
    }

    const cleanAadhaar = aadhaarNumber.replace(/\D/g, '');
    if (cleanAadhaar && !/^[0-9]{12}$/.test(cleanAadhaar)) {
      setError('Invalid Aadhaar Card Number. Must be exactly 12 digits.');
      setCurrentStep(0);
      return;
    }

    const resolvedJobTitle = jobTitle.trim() || selectedSector;
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const payload = {
        fullName: fullName.trim(),
        jobCategory: resolvedJobTitle,
        skills,
        experience,
        qualification,
        drivingLicense,
        currentSalary: currentSalary.trim(),
        expectedSalary: expectedSalary.trim(),
        aadhaarNumber: cleanAadhaar,
        aadhaarProofUrl: aadhaarProofUrl.trim(),
        aadhaarProofName: aadhaarProofName.trim(),
        employmentType,
        city: city.trim(),
        currentArea: currentArea.trim(),
        pincode: pincode.trim(),
        availability,
        contactPhone: phone,
        whatsappNumber: sameAsPhone ? phone : (whatsapp.trim() || phone),
        email: email.trim(),
        bio: bio.trim(),
        socialLinks,
        isAvailableForHire
      };

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/directory/my-career-profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Failed to save career profile.');
        setLoading(false);
        return;
      }

      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/career/profile', { replace: true });
    } catch (err) {
      console.error('Save career error:', err);
      setError('Server error saving career profile, please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-color)' }}>
        <Loader2 size={36} className="spin" color="var(--primary-blue)" style={{ marginBottom: '16px' }} />
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', fontWeight: '600' }}>Loading career setup flow...</p>
      </div>
    );
  }

  const currentSectorSkills = SECTOR_SKILLS_MAP[selectedSector] || [];
  const displayTitle = jobTitle.trim() || selectedSector;
  const initialLetter = (fullName.trim() || 'User').charAt(0).toUpperCase();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-color, #F8FAFC)', display: 'flex' }}>
      
      {/* Backdrop for mobile */}
      <div 
        className={`sidebar-backdrop ${isSidebarOpen ? 'open' : ''}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      {/* Left Sidebar Progress */}
      <div className={`onboarding-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        
        {/* Sidebar Header: height 64px, aligned with main header */}
        <div className="onboarding-sidebar-header" style={{
          height: '64px',
          minHeight: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          borderBottom: '1px solid var(--border-color)',
          background: 'var(--card-bg)',
          boxSizing: 'border-box'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => navigate('/')}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '8px', overflow: 'hidden' }}>
              <img src="/logo.jpg" alt="BizTech Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-title)', fontFamily: 'Plus Jakarta Sans', letterSpacing: '-0.5px' }}>BizTech</span>
              <span style={{
                fontSize: '10px',
                color: '#16A34A',
                fontWeight: '800',
                textTransform: 'uppercase',
                background: 'rgba(22, 163, 74, 0.1)',
                padding: '2px 6px',
                borderRadius: '6px'
              }}>Career</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ThemeToggle size="small" />
            <button className="sidebar-close-btn" onClick={() => setIsSidebarOpen(false)} title="Close Sidebar">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Sidebar Scrollable Body */}
        <div className="onboarding-sidebar-content" style={{ flex: 1, overflowY: 'auto', padding: '32px 24px', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)', margin: 0, fontWeight: '700' }}>Setup Progress</h3>
            <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--primary-blue)', background: 'rgba(37, 99, 235, 0.1)', padding: '2px 8px', borderRadius: '10px' }}>
              {Math.round(((currentStep) / (STEPS.length - 1)) * 100)}%
            </span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
            {/* Vertical Line */}
            <div style={{ position: 'absolute', left: '15px', top: '16px', bottom: '16px', width: '2px', background: 'var(--border-color)', zIndex: 0 }}></div>
            
            {STEPS.map((step, idx) => {
              const isCompleted = idx < currentStep;
              const isActive = idx === currentStep;
              const color = isCompleted ? '#10B981' : isActive ? 'var(--primary-blue, #2563EB)' : 'var(--border-color, #E2E8F0)';
              
              return (
                <div 
                  key={step.id} 
                  style={{ 
                    display: 'flex', 
                    gap: '14px', 
                    zIndex: 1, 
                    cursor: 'pointer',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: isActive ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
                    border: isActive ? '1px solid rgba(37, 99, 235, 0.2)' : '1px solid transparent',
                    transition: 'all 0.2s',
                    alignItems: 'center'
                  }}
                  onClick={() => {
                    if (idx <= currentStep || validateStep(currentStep)) {
                      setCurrentStep(idx);
                      scrollContentToTop();
                      if (window.innerWidth <= 768) setIsSidebarOpen(false);
                    }
                  }}
                  title={`Jump to Step ${idx + 1}: ${step.label}`}
                >
                  <div style={{ 
                    width: '32px', height: '32px', borderRadius: '50%', 
                    background: isCompleted ? '#10B981' : isActive ? 'var(--primary-blue, #2563EB)' : 'var(--card-bg, #FFFFFF)', 
                    border: `2px solid ${color}`,
                    color: isCompleted || isActive ? 'white' : 'var(--text-muted, #94A3B8)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    transition: 'all 0.3s',
                    fontWeight: '700',
                    fontSize: '13px',
                    boxShadow: isActive ? '0 0 0 4px rgba(37, 99, 235, 0.15)' : 'none'
                  }}>
                    {isCompleted ? <CheckCircle2 size={16} /> : idx + 1}
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <h4 style={{ margin: '0 0 2px 0', fontSize: '14px', color: isActive ? 'var(--primary-blue, #2563EB)' : (isCompleted ? 'var(--text-title)' : 'var(--text-muted)'), fontWeight: isActive ? '700' : '600', transition: 'color 0.2s' }}>{step.label}</h4>
                    <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-secondary, #64748B)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{step.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar Bottom Sync Badge */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid var(--border-color)',
          background: 'var(--card-bg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#10B981',
              boxShadow: '0 0 0 3px rgba(16, 185, 129, 0.2)'
            }} />
            <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)' }}>
              Directory Auto-Sync
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/career/profile')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              background: 'none',
              border: 'none',
              color: 'var(--primary-blue)',
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer',
              padding: 0
            }}
          >
            <Eye size={13} /> View
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="onboarding-main" style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, height: '100vh', overflow: 'hidden' }}>
        
        {/* Main Content Header: height 64px, perfectly aligned with sidebar header */}
        <div style={{
          height: '64px',
          minHeight: '64px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 32px',
          borderBottom: '1px solid var(--border-color)',
          background: 'var(--card-bg)',
          boxSizing: 'border-box'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {!isSidebarOpen && (
              <button
                className="sidebar-close-btn"
                onClick={() => setIsSidebarOpen(true)}
                title="Open Steps Sidebar"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--card-bg)',
                  color: 'var(--text-title)'
                }}
              >
                <Menu size={20} />
              </button>
            )}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '16px', fontWeight: '800', color: 'var(--text-title)', fontFamily: 'Plus Jakarta Sans' }}>
                  Career Profile Setup
                </span>
                <span style={{
                  fontSize: '11px',
                  color: 'var(--primary-blue)',
                  fontWeight: '800',
                  textTransform: 'uppercase',
                  background: 'rgba(37, 99, 235, 0.08)',
                  padding: '2px 8px',
                  borderRadius: '10px'
                }}>
                  Step {currentStep + 1} of {STEPS.length}
                </span>
              </div>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                {STEPS[currentStep].label} • {STEPS[currentStep].subtitle}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ThemeToggle size="small" />
            <LanguageSelector />
            <button
              type="button"
              onClick={() => navigate('/career/profile')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                background: 'transparent',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                color: 'var(--text-secondary)',
                fontSize: '12.5px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              <Eye size={14} /> View Profile
            </button>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <div id="career-form-scroll" style={{ flex: 1, overflowY: 'auto', padding: '36px 32px 60px 32px' }}>
          <div style={{ maxWidth: '880px', margin: '0 auto', width: '100%' }}>
            
            {/* Error Alert */}
            {error && (
              <div style={{
                background: '#FEF2F2',
                border: '1.5px solid #FECACA',
                color: '#B91C1C',
                padding: '14px 20px',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '600',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 4px 12px rgba(239,68,68,0.08)'
              }}>
                <X size={18} /> {error}
              </div>
            )}

            {/* Step Card Container */}
            <div style={{
              background: 'var(--card-bg)',
              borderRadius: '20px',
              border: '1px solid var(--border-color)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
              overflow: 'hidden'
            }}>
              
              {/* Step Header */}
              <div style={{
                padding: '28px 32px 20px 32px',
                borderBottom: '1px solid var(--border-color)',
                background: 'rgba(0,0,0,0.015)'
              }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', fontWeight: '800', color: 'var(--primary-blue)', background: 'rgba(37, 99, 235, 0.08)', padding: '3px 10px', borderRadius: '12px', textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: '8px' }}>
                  Step {currentStep + 1}: {STEPS[currentStep].label}
                </div>
                <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-title)', margin: '0 0 6px 0', fontFamily: 'Plus Jakarta Sans' }}>
                  {STEPS[currentStep].label}
                </h2>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
                  {STEPS[currentStep].subtitle}
                </p>
              </div>

              {/* Step Body */}
              <div style={{ padding: '32px' }}>
            
            {/* ================================================ */}
            {/* STEP 0: ROLE & INDUSTRY                          */}
            {/* ================================================ */}
            {currentStep === 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                {/* Full Legal Name */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                    Full Legal Name *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <User size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Kumar"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      style={{
                        width: '100%',
                        height: '46px',
                        padding: '0 16px 0 44px',
                        borderRadius: '10px',
                        border: '1.5px solid var(--border-color)',
                        fontSize: '14.5px',
                        fontWeight: '600',
                        color: 'var(--text-title)',
                        background: 'var(--card-bg)',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)', marginTop: '4px', display: 'block' }}>
                    This is the name displayed on your verified digital talent profile.
                  </span>
                </div>

                {/* Primary Industry Sector */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                    Choose Your Industry / Career Sector *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Layers size={18} color="#2563EB" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    <select
                      value={selectedSector}
                      onChange={e => setSelectedSector(e.target.value)}
                      style={{
                        width: '100%',
                        height: '46px',
                        padding: '0 16px 0 44px',
                        borderRadius: '10px',
                        border: '1.5px solid var(--border-color)',
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'var(--text-title)',
                        background: 'var(--card-bg)',
                        cursor: 'pointer'
                      }}
                    >
                      {SECTORS.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Popular Sector Quick Picks */}
                <div>
                  <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
                    ⚡ Common Career Paths:
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {['Retail, Counter & Supermarket', 'Accounting, Finance & Tally', 'Sales, Marketing & BD', 'IT & Software Development', 'Logistics, Transport & Drivers', 'Healthcare, Nursing & Pharmacy'].map(sec => (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => setSelectedSector(sec)}
                        style={{
                          padding: '7px 14px',
                          borderRadius: '20px',
                          fontSize: '12px',
                          fontWeight: '700',
                          border: selectedSector === sec ? '1.5px solid #2563EB' : '1px solid var(--border-color)',
                          background: selectedSector === sec ? '#EFF6FF' : 'var(--card-bg)',
                          color: selectedSector === sec ? '#2563EB' : 'var(--text-secondary)',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        {selectedSector === sec ? '✓ ' : ''}{sec}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Target Job Title / Specialization */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                    Target Job Title / Specialization (Optional)
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Briefcase size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      type="text"
                      placeholder={`e.g. Senior Store Cashier, Accountant, Delivery Executive...`}
                      value={jobTitle}
                      onChange={e => setJobTitle(e.target.value)}
                      style={{
                        width: '100%',
                        height: '46px',
                        padding: '0 16px 0 44px',
                        borderRadius: '10px',
                        border: '1.5px solid var(--border-color)',
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'var(--text-title)',
                        background: 'var(--card-bg)',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)', marginTop: '4px', display: 'block' }}>
                    If left blank, your selected sector name will be used as your headline title.
                  </span>
                </div>

                {/* Aadhaar Number & Document Upload (Unique + Admin Verification) */}
                <div style={{ background: 'rgba(37, 99, 235, 0.03)', padding: '18px', borderRadius: '14px', border: '1.5px solid var(--border-color)' }}>
                  <div style={{ fontSize: '13.5px', fontWeight: '800', color: 'var(--text-title)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldCheck size={16} color="#2563EB" /> Aadhaar Card & Identity Verification
                  </div>
                  <p style={{ margin: '0 0 14px 0', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    Provide your unique 12-digit Aadhaar number and upload your Aadhaar card proof for official verification by platform administrators.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '14px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '6px' }}>
                        Aadhaar Card Number (12 Digits)
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={12}
                        placeholder="e.g. 123456789012"
                        value={aadhaarNumber}
                        onChange={e => setAadhaarNumber(e.target.value.replace(/\D/g, '').slice(0, 12))}
                        style={{
                          width: '100%',
                          height: '44px',
                          padding: '0 12px',
                          borderRadius: '10px',
                          border: '1.5px solid var(--border-color)',
                          fontSize: '14px',
                          fontWeight: '700',
                          letterSpacing: '1.5px',
                          fontFamily: 'monospace',
                          color: 'var(--text-title)',
                          background: 'var(--card-bg)',
                          boxSizing: 'border-box'
                        }}
                      />
                      <span style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'block', marginTop: '4px' }}>
                        Must be 12 numeric digits and unique across candidates.
                      </span>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '6px' }}>
                        Upload Aadhaar Card Proof (Image or PDF)
                      </label>
                      {aadhaarProofUrl ? (
                        <div style={{ background: 'var(--card-bg)', border: '1.5px solid #BBF7D0', borderRadius: '10px', padding: '10px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                          <span style={{ fontSize: '12px', fontWeight: '700', color: '#166534', display: 'flex', alignItems: 'center', gap: '5px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            <CheckCircle2 size={15} color="#16A34A" /> {aadhaarProofName || 'Aadhaar Proof Uploaded'}
                          </span>
                          <label style={{ cursor: 'pointer', background: '#EFF6FF', color: '#2563EB', border: '1px solid #BFDBFE', padding: '4px 10px', borderRadius: '6px', fontSize: '11.5px', fontWeight: '700', flexShrink: 0 }}>
                            Change
                            <input type="file" accept="image/png,image/jpeg,image/webp,image/jpg,application/pdf" onChange={handleAadhaarUpload} style={{ display: 'none' }} />
                          </label>
                        </div>
                      ) : (
                        <label style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                          height: '44px',
                          background: 'var(--card-bg)',
                          border: '1.5px dashed #93C5FD',
                          borderRadius: '10px',
                          cursor: uploadingAadhaar ? 'not-allowed' : 'pointer',
                          color: '#2563EB',
                          fontSize: '12.5px',
                          fontWeight: '700',
                          padding: '0 12px'
                        }}>
                          {uploadingAadhaar ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                          <span>{uploadingAadhaar ? 'Uploading Aadhaar...' : 'Click to Upload Aadhaar Proof'}</span>
                          <input type="file" accept="image/png,image/jpeg,image/webp,image/jpg,application/pdf" disabled={uploadingAadhaar} onChange={handleAadhaarUpload} style={{ display: 'none' }} />
                        </label>
                      )}
                      {aadhaarError && <span style={{ fontSize: '11.5px', color: '#EF4444', fontWeight: '600', display: 'block', marginTop: '4px' }}>{aadhaarError}</span>}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ================================================ */}
            {/* STEP 1: SKILLS & COMPETENCIES                    */}
            {/* ================================================ */}
            {currentStep === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                {/* Active Selected Skills */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text-title)' }}>
                      Selected Skills & Tools ({skills.length}):
                    </span>
                    {skills.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSkills([])}
                        style={{ fontSize: '12px', color: '#EF4444', fontWeight: '700', background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  {skills.length === 0 ? (
                    <div style={{
                      padding: '24px',
                      borderRadius: '12px',
                      border: '1.5px dashed var(--border-color)',
                      textAlign: 'center',
                      color: 'var(--text-secondary)',
                      fontSize: '13.5px'
                    }}>
                      No skills added yet. Click on the recommended suggestions below or type a custom tool!
                    </div>
                  ) : (
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '8px',
                      background: 'rgba(22, 163, 74, 0.05)',
                      padding: '16px',
                      borderRadius: '14px',
                      border: '1.5px solid #BBF7D0'
                    }}>
                      {skills.map(sk => (
                        <span
                          key={sk}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '6px 14px',
                            borderRadius: '20px',
                            fontSize: '12.5px',
                            fontWeight: '700',
                            background: '#16A34A',
                            color: 'white',
                            boxShadow: '0 2px 5px rgba(22,163,74,0.2)'
                          }}
                        >
                          <Check size={13} strokeWidth={3} />
                          <span>{sk}</span>
                          <button
                            type="button"
                            onClick={() => toggleSkill(sk)}
                            style={{
                              background: 'rgba(255,255,255,0.25)',
                              border: 'none',
                              borderRadius: '50%',
                              width: '18px',
                              height: '18px',
                              color: 'white',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '11px',
                              padding: 0
                            }}
                          >
                            ✕
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Recommended Skills for Selected Sector */}
                <div>
                  <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text-title)', display: 'block', marginBottom: '10px' }}>
                    ⚡ Recommended Skills for <span style={{ color: '#2563EB' }}>{selectedSector}</span>:
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {currentSectorSkills.map(sk => {
                      const isSel = skills.includes(sk);
                      return (
                        <button
                          key={sk}
                          type="button"
                          onClick={() => toggleSkill(sk)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '8px 14px',
                            borderRadius: '16px',
                            fontSize: '12.5px',
                            fontWeight: '700',
                            border: isSel ? '1.5px solid #16A34A' : '1px solid var(--border-color)',
                            background: isSel ? '#DCFCE7' : 'var(--card-bg)',
                            color: isSel ? '#166534' : 'var(--text-secondary)',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          {isSel ? <Check size={13} color="#16A34A" /> : <Plus size={13} color="var(--text-secondary)" />}
                          <span>{sk}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Add Custom Skill */}
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text-title)', display: 'block', marginBottom: '8px' }}>
                    Add Any Other Skill, Tool, or Language:
                  </span>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <input
                      type="text"
                      placeholder="e.g. Adobe Photoshop, Forklift Operation, Spoken Hindi..."
                      value={customSkill}
                      onChange={e => setCustomSkill(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addCustomSkill();
                        }
                      }}
                      style={{
                        flex: 1,
                        height: '44px',
                        padding: '0 16px',
                        borderRadius: '10px',
                        border: '1.5px solid var(--border-color)',
                        fontSize: '13.5px',
                        color: 'var(--text-title)',
                        background: 'var(--card-bg)'
                      }}
                    />
                    <button
                      type="button"
                      onClick={addCustomSkill}
                      style={{
                        height: '44px',
                        padding: '0 22px',
                        background: '#16A34A',
                        color: 'white',
                        border: 'none',
                        borderRadius: '10px',
                        fontSize: '13.5px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        boxShadow: '0 2px 6px rgba(22,163,74,0.2)'
                      }}
                    >
                      <Plus size={15} /> Add
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ================================================ */}
            {/* STEP 2: EXPERIENCE, EDUCATION & SALARY           */}
            {/* ================================================ */}
            {currentStep === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
                  
                  {/* Experience */}
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                      Total Work Experience
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Clock size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                      <select
                        value={experience}
                        onChange={e => setExperience(e.target.value)}
                        style={{
                          width: '100%',
                          height: '46px',
                          padding: '0 14px 0 42px',
                          borderRadius: '10px',
                          border: '1.5px solid var(--border-color)',
                          fontSize: '13.5px',
                          fontWeight: '600',
                          color: 'var(--text-title)',
                          background: 'var(--card-bg)',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="Fresher (0 - 1 year)">Fresher (0 - 1 year)</option>
                        <option value="1 - 2 Years">1 - 2 Years</option>
                        <option value="3 - 5 Years">3 - 5 Years</option>
                        <option value="5 - 10 Years">5 - 10 Years</option>
                        <option value="10+ Years">10+ Years (Senior Lead)</option>
                      </select>
                    </div>
                  </div>

                  {/* Education */}
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                      Highest Qualification
                    </label>
                    <div style={{ position: 'relative' }}>
                      <GraduationCap size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                      <select
                        value={qualification}
                        onChange={e => setQualification(e.target.value)}
                        style={{
                          width: '100%',
                          height: '46px',
                          padding: '0 14px 0 42px',
                          borderRadius: '10px',
                          border: '1.5px solid var(--border-color)',
                          fontSize: '13.5px',
                          fontWeight: '600',
                          color: 'var(--text-title)',
                          background: 'var(--card-bg)',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="10th / Secondary">10th / SSLC</option>
                        <option value="12th / Higher Secondary">12th / HSC</option>
                        <option value="ITI / Diploma">ITI / Polytechnic Diploma</option>
                        <option value="Bachelor's Degree (Any)">Graduate / Bachelor's (B.Com, B.Sc, B.A)</option>
                        <option value="Engineering (B.E / B.Tech)">Engineering (B.E / B.Tech / BCA)</option>
                        <option value="Master's Degree (MBA / M.Tech)">Postgraduate (MBA, MCA, M.Com, M.Tech)</option>
                        <option value="Other / Self-Taught">Other / Self-Taught Professional</option>
                      </select>
                    </div>
                  </div>

                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
                  
                  {/* Current Salary */}
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                      Current Salary (Monthly INR)
                    </label>
                    <div style={{ position: 'relative' }}>
                      <IndianRupee size={18} color="#64748B" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                      <input
                        type="text"
                        placeholder="e.g. ₹18,000 / month or Fresher"
                        value={currentSalary}
                        onChange={e => setCurrentSalary(e.target.value)}
                        style={{
                          width: '100%',
                          height: '46px',
                          padding: '0 16px 0 42px',
                          borderRadius: '10px',
                          border: '1.5px solid var(--border-color)',
                          fontSize: '13.5px',
                          fontWeight: '600',
                          color: 'var(--text-title)',
                          background: 'var(--card-bg)',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>

                  {/* Expected Salary */}
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                      Expected Salary (Monthly INR)
                    </label>
                    <div style={{ position: 'relative' }}>
                      <IndianRupee size={18} color="#16A34A" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                      <input
                        type="text"
                        placeholder="e.g. ₹25,000 / month or Negotiable"
                        value={expectedSalary}
                        onChange={e => setExpectedSalary(e.target.value)}
                        style={{
                          width: '100%',
                          height: '46px',
                          padding: '0 16px 0 42px',
                          borderRadius: '10px',
                          border: '1.5px solid var(--border-color)',
                          fontSize: '13.5px',
                          fontWeight: '600',
                          color: 'var(--text-title)',
                          background: 'var(--card-bg)',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>

                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
                  {/* Employment Type */}
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                      Employment Preference
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Briefcase size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                      <select
                        value={employmentType}
                        onChange={e => setEmploymentType(e.target.value)}
                        style={{
                          width: '100%',
                          height: '46px',
                          padding: '0 14px 0 42px',
                          borderRadius: '10px',
                          border: '1.5px solid var(--border-color)',
                          fontSize: '13.5px',
                          fontWeight: '600',
                          color: 'var(--text-title)',
                          background: 'var(--card-bg)',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="Full-time">Full-time Regular</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Remote / Work from Home">Remote / Work from Home</option>
                        <option value="Contract / Freelance">Contract / Freelance</option>
                        <option value="Shift Work">Rotational / Night Shifts</option>
                      </select>
                    </div>
                  </div>

                </div>

                {/* Driving License */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                    Commercial / Personal Driving License
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Truck size={18} color="var(--text-secondary)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                    <select
                      value={drivingLicense}
                      onChange={e => setDrivingLicense(e.target.value)}
                      style={{
                        width: '100%',
                        height: '46px',
                        padding: '0 14px 0 42px',
                        borderRadius: '10px',
                        border: '1.5px solid var(--border-color)',
                        fontSize: '13.5px',
                        fontWeight: '600',
                        color: 'var(--text-title)',
                        background: 'var(--card-bg)',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="None / Not Required">None / Not Required</option>
                      <option value="Two Wheeler">Two Wheeler</option>
                      <option value="LMV (Car / Van)">LMV (Car / Van)</option>
                      <option value="HMV (Heavy Commercial)">HMV (Heavy Commercial Goods/Passenger)</option>
                      <option value="Forklift / Special Vehicle">Forklift / Special Equipment</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* ================================================ */}
            {/* STEP 3: LOCATION, CONTACT & BIO                  */}
            {/* ================================================ */}
            {currentStep === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                
                {/* City, Area & Notice Period */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                      Current City *
                    </label>
                    <div style={{ position: 'relative' }}>
                      <MapPin size={18} color="#2563EB" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Madurai"
                        value={city}
                        onChange={e => setCity(e.target.value)}
                        style={{
                          width: '100%',
                          height: '46px',
                          padding: '0 14px 0 40px',
                          borderRadius: '10px',
                          border: '1.5px solid var(--border-color)',
                          fontSize: '13.5px',
                          fontWeight: '600',
                          color: 'var(--text-title)',
                          background: 'var(--card-bg)',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                      Locality / Area
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Anna Nagar"
                      value={currentArea}
                      onChange={e => setCurrentArea(e.target.value)}
                      style={{
                        width: '100%',
                        height: '46px',
                        padding: '0 14px',
                        borderRadius: '10px',
                        border: '1.5px solid var(--border-color)',
                        fontSize: '13.5px',
                        fontWeight: '600',
                        color: 'var(--text-title)',
                        background: 'var(--card-bg)',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                      Notice Period
                    </label>
                    <select
                      value={availability}
                      onChange={e => setAvailability(e.target.value)}
                      style={{
                        width: '100%',
                        height: '46px',
                        padding: '0 14px',
                        borderRadius: '10px',
                        border: '1.5px solid var(--border-color)',
                        fontSize: '13.5px',
                        fontWeight: '600',
                        color: 'var(--text-title)',
                        background: 'var(--card-bg)',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="Immediate">Immediate Joiner</option>
                      <option value="Within 15 days">Within 15 Days</option>
                      <option value="1 Month">1 Month</option>
                      <option value="2 Months">2 Months</option>
                    </select>
                  </div>
                </div>

                {/* Phone & WhatsApp */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                      Interview Contact Phone
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Phone size={18} color="#16A34A" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="e.g. 9876543210"
                        value={phone}
                        onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        style={{
                          width: '100%',
                          height: '46px',
                          padding: '0 14px 0 40px',
                          borderRadius: '10px',
                          border: '1.5px solid var(--border-color)',
                          fontSize: '13.5px',
                          fontWeight: '600',
                          color: 'var(--text-title)',
                          background: 'var(--card-bg)',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <label style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-title)' }}>
                        WhatsApp Number
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={sameAsPhone}
                          onChange={e => setSameAsPhone(e.target.checked)}
                          style={{ accentColor: '#16A34A' }}
                        />
                        Same as phone
                      </label>
                    </div>
                    <div style={{ position: 'relative' }}>
                      <MessageSquare size={18} color="#16A34A" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                      <input
                        type="tel"
                        maxLength={10}
                        disabled={sameAsPhone}
                        placeholder="e.g. 9876543210"
                        value={sameAsPhone ? phone : whatsapp}
                        onChange={e => setWhatsapp(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        style={{
                          width: '100%',
                          height: '46px',
                          padding: '0 14px 0 40px',
                          borderRadius: '10px',
                          border: '1.5px solid var(--border-color)',
                          fontSize: '13.5px',
                          fontWeight: '600',
                          color: 'var(--text-title)',
                          background: sameAsPhone ? 'rgba(0,0,0,0.03)' : 'var(--card-bg)',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Professional Bio */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '700', color: 'var(--text-title)', marginBottom: '8px' }}>
                    Professional Summary / Bio
                  </label>
                  <textarea
                    rows={4}
                    placeholder="e.g. Experienced professional with 3+ years in retail operations, customer handling, and POS billing. Eager to contribute to a growing enterprise..."
                    value={bio}
                    onChange={e => setBio(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '14px',
                      borderRadius: '10px',
                      border: '1.5px solid var(--border-color)',
                      fontSize: '13.5px',
                      color: 'var(--text-title)',
                      background: 'var(--card-bg)',
                      boxSizing: 'border-box',
                      fontFamily: 'inherit',
                      lineHeight: 1.5
                    }}
                  />
                </div>

                {/* Social Media & Website Links (Any 2 for Free Plan) */}
                <SocialLinksInputs
                  value={socialLinks}
                  onChange={setSocialLinks}
                  maxLinks={2}
                  title="Website & Social Media Links (Any 2)"
                />

                {/* Actively Available for Hire Switch */}
                <div style={{
                  background: isAvailableForHire ? '#F0FDF4' : 'rgba(0,0,0,0.03)',
                  border: isAvailableForHire ? '1.5px solid #BBF7D0' : '1.5px solid var(--border-color)',
                  padding: '16px 20px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }}
                onClick={() => setIsAvailableForHire(!isAvailableForHire)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: isAvailableForHire ? '#22C55E' : '#94A3B8',
                      boxShadow: isAvailableForHire ? '0 0 0 4px #DCFCE7' : 'none'
                    }} />
                    <div>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: isAvailableForHire ? '#166534' : 'var(--text-title)' }}>
                        Actively Available for Immediate Hiring
                      </span>
                      <span style={{ fontSize: '12px', color: isAvailableForHire ? '#15803D' : 'var(--text-secondary)', display: 'block' }}>
                        Shows your profile with active green availability badge in directory searches
                      </span>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={isAvailableForHire}
                    onChange={e => setIsAvailableForHire(e.target.checked)}
                    onClick={e => e.stopPropagation()}
                    style={{ width: '20px', height: '20px', accentColor: '#16A34A', cursor: 'pointer' }}
                  />
                </div>
              </div>
            )}

            {/* ================================================ */}
            {/* STEP 4: REVIEW & PUBLISH                         */}
            {/* ================================================ */}
            {currentStep === 4 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                
                {/* Candidate Digital Storefront Card */}
                <div style={{
                  background: 'var(--card-bg)',
                  borderRadius: '18px',
                  border: '1.5px solid var(--border-color)',
                  overflow: 'hidden',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
                }}>
                  {/* Banner */}
                  <div style={{
                    background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #38BDF8 100%)',
                    padding: '20px 24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    color: 'white'
                  }}>
                    <span style={{ fontSize: '12px', fontWeight: '800', background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '14px', backdropFilter: 'blur(4px)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <CheckCircle2 size={13} /> Verified Candidate Storefront
                    </span>
                    <span style={{
                      fontSize: '12px',
                      fontWeight: '800',
                      background: isAvailableForHire ? '#DCFCE7' : '#F1F5F9',
                      color: isAvailableForHire ? '#15803D' : '#64748B',
                      padding: '4px 12px',
                      borderRadius: '14px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: isAvailableForHire ? '#16A34A' : '#94A3B8' }} />
                      {isAvailableForHire ? 'Available for Hire' : 'Unavailable'}
                    </span>
                  </div>

                  {/* Body */}
                  <div style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '18px' }}>
                      <div style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '16px',
                        background: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '900',
                        fontSize: '24px',
                        fontFamily: 'Plus Jakarta Sans',
                        boxShadow: '0 4px 12px rgba(37,99,235,0.25)'
                      }}>
                        {initialLetter}
                      </div>
                      <div>
                        <h3 style={{ fontSize: '20px', fontWeight: '800', margin: '0 0 2px 0', color: 'var(--text-title)' }}>
                          {fullName.trim() || 'Your Full Name'}
                        </h3>
                        <span style={{ fontSize: '14px', fontWeight: '700', color: '#2563EB' }}>
                          {displayTitle}
                        </span>
                      </div>
                    </div>

                    {/* Chips */}
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
                      {city && (
                        <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', background: 'rgba(0,0,0,0.04)', padding: '4px 10px', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <MapPin size={12} color="#2563EB" /> {city}{currentArea ? `, ${currentArea}` : ''}
                        </span>
                      )}
                      <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', background: 'rgba(0,0,0,0.04)', padding: '4px 10px', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={12} color="#16A34A" /> {experience}
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', background: 'rgba(0,0,0,0.04)', padding: '4px 10px', borderRadius: '8px' }}>
                        {employmentType}
                      </span>
                      {currentSalary && (
                        <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569', background: '#F1F5F9', padding: '4px 10px', borderRadius: '8px' }}>
                          Current: ₹ {currentSalary}
                        </span>
                      )}
                      {expectedSalary && (
                        <span style={{ fontSize: '12px', fontWeight: '800', color: '#166534', background: '#DCFCE7', padding: '4px 10px', borderRadius: '8px' }}>
                          Expected: ₹ {expectedSalary}
                        </span>
                      )}
                      {aadhaarNumber && (
                        <span style={{ fontSize: '12px', fontWeight: '700', color: '#1E40AF', background: '#EFF6FF', padding: '4px 10px', borderRadius: '8px' }}>
                          Aadhaar Added (Pending Admin Verification)
                        </span>
                      )}
                    </div>

                    {/* Skills Summary */}
                    <div style={{ marginBottom: '18px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '800', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.4px', display: 'block', marginBottom: '8px' }}>
                        Active Skills & Core Competencies ({skills.length})
                      </span>
                      {skills.length === 0 ? (
                        <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                          No skills selected yet.
                        </span>
                      ) : (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {skills.map(sk => (
                            <span key={sk} style={{ fontSize: '12px', fontWeight: '700', background: '#EFF6FF', color: '#1E40AF', padding: '4px 10px', borderRadius: '12px' }}>
                              {sk}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Bio Quote */}
                    {bio.trim() && (
                      <div style={{
                        fontSize: '13px',
                        color: 'var(--text-secondary)',
                        fontStyle: 'italic',
                        background: 'rgba(0,0,0,0.02)',
                        padding: '12px 16px',
                        borderRadius: '10px',
                        marginBottom: '18px',
                        lineHeight: 1.5
                      }}>
                        "{bio}"
                      </div>
                    )}

                    {/* Contact Channels */}
                    <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                      <div style={{ fontSize: '13px', color: 'var(--text-title)', fontWeight: '600' }}>
                        {phone.trim() ? `📞 Phone: +91 ${phone}` : '📞 Contact Phone Ready'}
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: '800', color: '#16A34A', background: '#DCFCE7', padding: '4px 12px', borderRadius: '12px' }}>
                        Direct Recruiter Access Enabled
                      </span>
                    </div>

                  </div>
                </div>

                {/* Section Review List with 1-click jump to edit */}
                <div style={{ background: 'rgba(0,0,0,0.02)', borderRadius: '14px', padding: '18px', border: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '12.5px', fontWeight: '800', color: 'var(--text-title)', display: 'block', marginBottom: '12px' }}>
                    Quick Step Review (Click any step to edit):
                  </span>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(0)}
                      style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', textAlign: 'left', cursor: 'pointer' }}
                    >
                      <div style={{ fontSize: '11px', color: '#2563EB', fontWeight: '700' }}>1. Role & Sector</div>
                      <div style={{ fontSize: '12.5px', fontWeight: '700', color: 'var(--text-title)', marginTop: '2px' }}>{displayTitle}</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', textAlign: 'left', cursor: 'pointer' }}
                    >
                      <div style={{ fontSize: '11px', color: '#16A34A', fontWeight: '700' }}>2. Skills</div>
                      <div style={{ fontSize: '12.5px', fontWeight: '700', color: 'var(--text-title)', marginTop: '2px' }}>{skills.length} Skills Added</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', textAlign: 'left', cursor: 'pointer' }}
                    >
                      <div style={{ fontSize: '11px', color: '#7C3AED', fontWeight: '700' }}>3. Background</div>
                      <div style={{ fontSize: '12.5px', fontWeight: '700', color: 'var(--text-title)', marginTop: '2px' }}>{experience}</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', textAlign: 'left', cursor: 'pointer' }}
                    >
                      <div style={{ fontSize: '11px', color: '#D97706', fontWeight: '700' }}>4. Location & Phone</div>
                      <div style={{ fontSize: '12.5px', fontWeight: '700', color: 'var(--text-title)', marginTop: '2px' }}>{city || 'Not set'}</div>
                    </button>
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Step Footer Navigation Bar */}
          <div style={{
            padding: '20px 32px',
            borderTop: '1px solid var(--border-color)',
            background: 'rgba(0,0,0,0.015)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            {/* Back Button */}
            {currentStep > 0 ? (
              <button
                type="button"
                onClick={handleBack}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '11px 20px',
                  borderRadius: '10px',
                  border: '1.5px solid var(--border-color)',
                  background: 'var(--card-bg)',
                  color: 'var(--text-title)',
                  fontSize: '13.5px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                <ArrowLeft size={16} /> Back
              </button>
            ) : <div />}

            {/* Next or Submit Button */}
            {currentStep < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'var(--primary-blue)',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(37,99,235,0.25)'
                }}
              >
                Next Step <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 32px',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)',
                  color: 'white',
                  fontSize: '14.5px',
                  fontWeight: '800',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  boxShadow: '0 6px 18px rgba(22,163,74,0.3)'
                }}
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="spin" />
                    <span>Publishing Profile...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} />
                    <span>Publish & Launch Career Profile</span>
                  </>
                )}
              </button>
            )}

          </div>

        </div>

      </div>

    </div>

  </div>

</div>
);
};

export default CareerSetup;
