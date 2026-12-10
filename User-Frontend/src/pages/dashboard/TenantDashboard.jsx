import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { IndianRupee, Users, Store, Activity, Calendar, FileText, Settings, ArrowUpRight, ArrowDownRight, CreditCard, Clock, CheckCircle2, MapPin, UserCheck, Phone, Package, Archive, ShoppingCart, TrendingUp, ShieldCheck, Wrench, Sparkles, Upload, AlertTriangle, X, Eye, RefreshCw } from 'lucide-react';
import SubscriptionRenewalModal from '@/components/SubscriptionRenewalModal';
import { SocialLinksBar, SocialLinksInputs } from '@/components/SocialLinksBar';

const TenantDashboard = () => {
  const navigate = useNavigate();
  const tenantType = Number(localStorage.getItem('tenantType')) || 1;
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch (e) {
      return null;
    }
  });
  const modules = currentUser?.modules || [];
  const [pricingPlan, setPricingPlan] = useState(null);
  const [singleBranch, setSingleBranch] = useState(null);
  const [employeeCount, setEmployeeCount] = useState(0);
  const [showRenewalModal, setShowRenewalModal] = useState(false);

  // Proof Reupload Modal State
  const [showReuploadModal, setShowReuploadModal] = useState(false);
  const [reuploadFile, setReuploadFile] = useState(null);
  const [reuploadPreview, setReuploadPreview] = useState('');
  const [reuploadUtr, setReuploadUtr] = useState('');
  const [reuploadLoading, setReuploadLoading] = useState(false);
  const [reuploadError, setReuploadError] = useState('');
  const [reuploadSuccess, setReuploadSuccess] = useState('');

  // Quick Social Links Modal State
  const [showSocialModal, setShowSocialModal] = useState(false);
  const [socialForm, setSocialForm] = useState({ youtube: '', facebook: '', instagram: '', linkedin: '', whatsapp: '' });
  const [socialSaving, setSocialSaving] = useState(false);
  const [socialError, setSocialError] = useState('');

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.status === 403) {
          const errData = await res.json().catch(() => ({}));
          if (errData?.isRejected || errData?.subscriptionStatus === 'Rejected') {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            localStorage.removeItem('modules');
            localStorage.removeItem('tenantType');
            localStorage.removeItem('activeBusiness');
            navigate('/login', {
              replace: true,
              state: {
                rejectedNotice: {
                  message: errData.message || 'Your payment verification was rejected by admin.',
                  rejectionReason: errData.rejectionReason || ''
                }
              }
            });
            return;
          }
        }
        if (res.ok) {
          const freshUser = await res.json();
          setCurrentUser(freshUser);
          localStorage.setItem('user', JSON.stringify(freshUser));
        }
      } catch (e) {
        console.error('Failed to refresh user profile:', e);
      }
    };
    fetchMe();
  }, []);

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/pricing`);
        if (res.ok) {
          const data = await res.json();
          const targetTitle = `Type ${tenantType}`;
          const plan = data.find(p => p.customerType.includes(targetTitle) || targetTitle.includes(p.customerType));
          if (plan) setPricingPlan(plan);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchPricing();
  }, [tenantType]);

  useEffect(() => {
    const fetchDashboardBranchData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const headers = { 'Authorization': `Bearer ${token}` };

        if (tenantType === 1 || tenantType === 2) {
          const [branchRes, empRes] = await Promise.all([
            tenantType === 2 ? fetch(`${import.meta.env.VITE_API_URL}/api/branches`, { headers }) : Promise.resolve(null),
            fetch(`${import.meta.env.VITE_API_URL}/api/employees`, { headers })
          ]);
          if (branchRes && branchRes.ok) {
            const branchData = await branchRes.json();
            if (Array.isArray(branchData) && branchData.length > 0) {
              setSingleBranch(branchData[0]);
            }
          }
          if (empRes && empRes.ok) {
            const empData = await empRes.json();
            if (Array.isArray(empData)) {
              setEmployeeCount(empData.length);
            }
          }
        }
      } catch (e) {
        console.error('Error fetching dashboard branch data:', e);
      }
    };

    fetchDashboardBranchData();
  }, [tenantType]);

  // Mock data tailored for each archetype
  const getStats = () => {
    if (tenantType === 1) return [
      { title: 'Today\'s Sales', value: '₹12,450', trend: '+14%', up: true, icon: <IndianRupee size={20} />, color: '#10B981', bg: '#D1FAE5' },
      { title: 'Workforce', value: `${employeeCount} Staff`, trend: 'Owner-Managed', up: true, icon: <Users size={20} />, color: '#3B82F6', bg: '#DBEAFE' },
      { title: 'Active Inventory', value: '842', trend: '+3%', up: true, icon: <Store size={20} />, color: '#F59E0B', bg: '#FEF3C7' },
      { title: 'Monthly Revenue', value: '₹2.4L', trend: '+8%', up: true, icon: <Activity size={20} />, color: '#8B5CF6', bg: '#EDE9FE' },
    ];
    if (tenantType === 2) return [
      { title: 'Branch Location', value: singleBranch?.location || singleBranch?.name || 'Main Store', trend: singleBranch?.type || 'Store', up: true, icon: <Store size={20} />, color: '#2563EB', bg: '#EFF6FF' },
      { title: 'Branch Workforce', value: `${employeeCount} Active Staff`, trend: 'Assigned', up: true, icon: <Users size={20} />, color: '#10B981', bg: '#D1FAE5' },
      { title: 'Branch Manager', value: singleBranch?.manager || 'Assigned', trend: 'Supervisor', up: true, icon: <UserCheck size={20} />, color: '#8B5CF6', bg: '#EDE9FE' },
      { title: 'Contact Phone', value: singleBranch?.contactNumber || 'Available', trend: 'Verified', up: true, icon: <Phone size={20} />, color: '#F59E0B', bg: '#FEF3C7' },
    ];
    return [
      { title: 'Active Branches', value: '12', trend: '+2 this year', up: true, icon: <Store size={20} />, color: '#3B82F6', bg: '#DBEAFE' },
      { title: 'Total Workforce', value: '342', trend: '+12%', up: true, icon: <Users size={20} />, color: '#10B981', bg: '#D1FAE5' },
      { title: 'Cross-Branch Rev', value: '₹4.2Cr', trend: '+24%', up: true, icon: <Activity size={20} />, color: '#8B5CF6', bg: '#EDE9FE' },
      { title: 'System Alerts', value: '2', trend: 'Needs Review', up: false, icon: <Settings size={20} />, color: '#EF4444', bg: '#FEE2E2' },
    ];
  };

  const getRecentActivity = () => {
    if (tenantType === 1) return [
      { id: 1, action: 'Order #8924 fulfilled', time: '10 mins ago', status: 'Completed', type: 'Sales' },
      { id: 2, action: 'Inventory restock: Coffee Beans', time: '1 hour ago', status: 'Pending', type: 'Inventory' },
      { id: 3, action: 'Daily settlement generated', time: '3 hours ago', status: 'Completed', type: 'Finance' },
    ];
    if (tenantType === 2) return [
      { id: 1, action: 'Sarah Jenkins clocked in', time: '15 mins ago', status: 'Active', type: 'Attendance' },
      { id: 2, action: 'Leave request: Michael (Sick)', time: '2 hours ago', status: 'Pending', type: 'HR' },
      { id: 3, action: 'Weekly roster published', time: '4 hours ago', status: 'Completed', type: 'Management' },
    ];
    return [
      { id: 1, action: 'Branch #04 (Downtown) opened', time: '30 mins ago', status: 'Active', type: 'Operations' },
      { id: 2, action: 'Manager approval required: Payroll', time: '1 hour ago', status: 'Pending', type: 'Finance' },
      { id: 3, action: 'Global policy update distributed', time: '5 hours ago', status: 'Completed', type: 'Compliance' },
    ];
  };

  const stats = getStats();
  const activities = getRecentActivity();

  const subStatus = currentUser?.subscriptionStatus;
  const isOwnerRole = !currentUser?.role || currentUser.role === 'owner';
  const isPendingApproval = subStatus === 'Pending Approval';
  const isReuploadRequested = subStatus === 'Reupload Requested';

  const openReuploadModal = () => {
    setReuploadUtr(currentUser?.paymentProof?.utrNumber || currentUser?.subscription?.transactionId || '');
    setReuploadFile(null);
    setReuploadPreview('');
    setReuploadError('');
    setShowReuploadModal(true);
  };

  const openSocialModal = () => {
    const existing = currentUser?.socialLinks || {};
    setSocialForm({
      youtube: existing.youtube || '',
      facebook: existing.facebook || '',
      instagram: existing.instagram || '',
      linkedin: existing.linkedin || '',
      whatsapp: existing.whatsapp || ''
    });
    setSocialError('');
    setShowSocialModal(true);
  };

  const handleSaveSocialLinks = async (e) => {
    e.preventDefault();
    setSocialError('');
    try {
      setSocialSaving(true);
      const token = localStorage.getItem('token');
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ socialLinks: socialForm })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to update social links');
      }
      const updatedUser = {
        ...currentUser,
        socialLinks: data.socialLinks || socialForm
      };
      setCurrentUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      window.dispatchEvent(new Event('userProfileUpdated'));
      setShowSocialModal(false);
    } catch (err) {
      setSocialError(err.message || 'Failed to update social links');
    } finally {
      setSocialSaving(false);
    }
  };

  const handleReuploadFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      setReuploadError('File size must be under 15MB.');
      return;
    }
    setReuploadError('');
    setReuploadFile(file);
    if (file.type?.startsWith('image/')) {
      setReuploadPreview(URL.createObjectURL(file));
    } else {
      setReuploadPreview('');
    }
  };

  const handleSubmitReupload = async (e) => {
    e.preventDefault();
    setReuploadError('');
    if (!reuploadFile) {
      setReuploadError('Please select a new payment screenshot or PDF receipt.');
      return;
    }

    try {
      setReuploadLoading(true);
      const token = localStorage.getItem('token');

      const formData = new FormData();
      formData.append('proof', reuploadFile);

      const uploadRes = await fetch(`${import.meta.env.VITE_API_URL}/api/payment/upload-proof`, {
        method: 'POST',
        body: formData
      });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok || !uploadData.success) {
        throw new Error(uploadData.message || 'Failed to upload payment proof file');
      }

      const submitRes = await fetch(`${import.meta.env.VITE_API_URL}/api/payment/reupload-proof`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          proofUrl: uploadData.fileUrl,
          originalFileName: uploadData.originalName || reuploadFile.name,
          fileType: uploadData.mimetype || reuploadFile.type || '',
          utrNumber: reuploadUtr.trim()
        })
      });

      const submitData = await submitRes.json();
      if (!submitRes.ok || !submitData.success) {
        throw new Error(submitData.message || 'Failed to submit new payment proof');
      }

      const updatedUser = {
        ...currentUser,
        subscriptionStatus: submitData.subscriptionStatus || 'Pending Approval',
        paymentProof: submitData.paymentProof || currentUser?.paymentProof
      };
      setCurrentUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      window.dispatchEvent(new Event('userProfileUpdated'));

      setShowReuploadModal(false);
      setReuploadSuccess(submitData.message || 'New payment proof uploaded successfully! Awaiting admin verification.');
    } catch (err) {
      setReuploadError(err.message || 'Error uploading payment proof');
    } finally {
      setReuploadLoading(false);
    }
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto', animation: 'fadeIn 0.3s ease-out' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0F172A', marginBottom: '8px', letterSpacing: '-0.5px' }}>
            {currentUser?.role === 'employee' 
              ? `Welcome back, ${currentUser?.fullName || 'Employee'}!` 
              : currentUser?.role === 'investor'
              ? `Welcome back, ${currentUser?.fullName || 'Stakeholder'}!`
              : tenantType === 1 
              ? 'My Business Overview' 
              : tenantType === 2 
              ? 'Branch Dashboard' 
              : 'Enterprise Command Center'}
          </h1>
          <p style={{ color: '#64748B', fontSize: '15px', margin: 0 }}>
            {currentUser?.role === 'employee' 
              ? `Employee Portal • ${currentUser?.designation || 'Staff'} • ${currentUser?.branchName || 'Workspace'}` 
              : currentUser?.role === 'investor'
              ? `Investor Portal • Transparent Financial & Operational Overview (View-Only)`
              : "Here's what's happening in your workspace today."}
          </p>
          <div style={{ marginTop: '12px' }}>
            <SocialLinksBar
              socialLinks={currentUser?.socialLinks || {}}
              isOwner={isOwnerRole}
              onManage={openSocialModal}
            />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', background: 'white', border: '1px solid #E2E8F0', borderRadius: '8px', color: '#0F172A', fontWeight: '500', fontSize: '14px', cursor: 'pointer', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
            <Calendar size={16} /> Filter Date
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', background: '#2563EB', border: 'none', borderRadius: '8px', color: 'white', fontWeight: '500', fontSize: '14px', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(37,99,235,0.2)' }}>
            <FileText size={16} /> Generate Report
          </button>
        </div>
      </div>

      {/* Reupload Success Alert */}
      {reuploadSuccess && (
        <div style={{
          background: '#ECFDF5',
          border: '1px solid #A7F3D0',
          borderRadius: '14px',
          padding: '14px 18px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          color: '#065F46'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '600' }}>
            <CheckCircle2 size={18} color="#059669" />
            <span>{reuploadSuccess}</span>
          </div>
          <button
            type="button"
            onClick={() => setReuploadSuccess('')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#047857', display: 'flex' }}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Payment Reupload Requested Banner */}
      {isReuploadRequested && (
        <div style={{
          background: 'linear-gradient(135deg, #F5F3FF 0%, #FFFBEB 100%)',
          border: '1.5px solid #C4B5FD',
          borderRadius: '16px',
          padding: '20px 24px',
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          boxShadow: '0 4px 14px rgba(124, 58, 237, 0.08)'
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', flex: '1 1 360px' }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '12px',
              background: '#EDE9FE', color: '#6D28D9',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <AlertTriangle size={22} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#4C1D95' }}>
                  Action Required: Please Reupload Payment Proof
                </h3>
                <span style={{ fontSize: '11px', fontWeight: '700', background: '#DDD6FE', color: '#5B21B6', padding: '2px 9px', borderRadius: '12px' }}>
                  Reupload Requested
                </span>
              </div>
              <p style={{ margin: '0 0 6px 0', fontSize: '13.5px', color: '#334155', lineHeight: '1.5' }}>
                <strong>Admin Note:</strong>{' '}
                {currentUser?.paymentProof?.reuploadReason || currentUser?.paymentProof?.rejectionReason || 'The uploaded payment proof image is unclear or details are not visible properly. Please upload a clearer screenshot or PDF.'}
              </p>
              {currentUser?.paymentProof?.utrNumber && (
                <div style={{ fontSize: '12px', color: '#64748B' }}>
                  Current UTR: <strong style={{ fontFamily: 'monospace', color: '#0F172A' }}>{currentUser.paymentProof.utrNumber}</strong>
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {isOwnerRole ? (
              <button
                type="button"
                onClick={openReuploadModal}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '11px 20px',
                  background: '#7C3AED',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '13.5px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(124, 58, 237, 0.25)'
                }}
              >
                <Upload size={16} /> Reupload Payment Proof
              </button>
            ) : (
              <span style={{ fontSize: '12.5px', fontWeight: '600', color: '#6D28D9', background: 'white', padding: '8px 12px', borderRadius: '8px', border: '1px solid #DDD6FE' }}>
                Please notify the workspace owner to reupload proof.
              </span>
            )}
          </div>
        </div>
      )}

      {/* Pending Admin Approval Banner (Non-blocking) */}
      {isPendingApproval && (
        <div style={{
          background: '#FFFBEB',
          border: '1px solid #FDE68A',
          borderRadius: '14px',
          padding: '16px 22px',
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '14px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: '1 1 320px' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px',
              background: '#FEF3C7', color: '#D97706',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <Clock size={20} />
            </div>
            <div>
              <div style={{ fontSize: '14.5px', fontWeight: '800', color: '#92400E', marginBottom: '2px' }}>
                UPI Payment Verification Pending Admin Approval
              </div>
              <div style={{ fontSize: '13px', color: '#B45309', lineHeight: '1.45' }}>
                Your workspace remains open while the platform administrator verifies your payment receipt
                {currentUser?.paymentProof?.utrNumber ? ` (UTR: ${currentUser.paymentProof.utrNumber})` : ''}.
              </div>
            </div>
          </div>

          {isOwnerRole && (
            <button
              type="button"
              onClick={openReuploadModal}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                background: 'white',
                color: '#B45309',
                border: '1px solid #FCD34D',
                borderRadius: '8px',
                fontSize: '12.5px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              <Upload size={14} /> Update / Reupload Proof
            </button>
          )}
        </div>
      )}

      {/* Single Branch Card for Type 2 */}
      {tenantType === 2 && (
        <div style={{
          background: 'white',
          borderRadius: '16px',
          border: '1px solid #E2E8F0',
          padding: '24px 28px',
          marginBottom: '28px',
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <div style={{
              width: '54px', height: '54px', borderRadius: '14px',
              background: '#EFF6FF', color: '#2563EB',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0
            }}>
              <Store size={28} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#0F172A', margin: 0 }}>
                  {singleBranch?.name || 'Main Branch'}
                </h2>
                <span style={{
                  fontSize: '12px', fontWeight: '600',
                  background: '#DBEAFE', color: '#1D4ED8',
                  padding: '2px 10px', borderRadius: '12px'
                }}>
                  {singleBranch?.type || 'Retail Store'} • Single Branch Archetype
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap', fontSize: '14px', color: '#64748B' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={15} color="#2563EB" /> {singleBranch?.location || 'Address not specified'}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <UserCheck size={15} color="#16A34A" /> Manager: <strong>{singleBranch?.manager || 'Not Assigned'}</strong>
                </span>
                {singleBranch?.contactNumber && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Phone size={15} color="#F59E0B" /> {singleBranch.contactNumber}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        {stats.map((stat, i) => (
          <div key={i} style={{ background: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)', transition: 'transform 0.2s', cursor: 'default' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: stat.bg, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {stat.icon}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', fontWeight: '600', color: stat.up ? '#10B981' : '#F59E0B', background: stat.up ? '#D1FAE5' : '#FEF3C7', padding: '4px 8px', borderRadius: '20px' }}>
                {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {stat.trend}
              </div>
            </div>  
            <h3 style={{ fontSize: '15px', color: '#64748B', fontWeight: '500', marginBottom: '8px' }}>{stat.title}</h3>
            <div style={{ fontSize: '28px', fontWeight: '800', color: '#0F172A', letterSpacing: '-0.5px' }}>{stat.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        {/* Recent Activity Table */}
        <div style={{ gridColumn: '1 / -1', background: 'white', borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '24px', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0F172A', margin: 0 }}>Recent Activity</h2>
            <button style={{ background: 'none', border: 'none', color: '#2563EB', fontWeight: '600', fontSize: '14px', cursor: 'pointer' }}>View All</button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: '600px', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#F8FAFC' }}>
                  <th style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: '#64748B', borderBottom: '1px solid #E2E8F0', width: '60px' }}>S.No</th>
                  <th style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: '#64748B', borderBottom: '1px solid #E2E8F0' }}>Action</th>
                  <th style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: '#64748B', borderBottom: '1px solid #E2E8F0' }}>Type</th>
                  <th style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: '#64748B', borderBottom: '1px solid #E2E8F0' }}>Time</th>
                  <th style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: '#64748B', borderBottom: '1px solid #E2E8F0' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((act, idx) => (
                  <tr key={act.id} style={{ borderBottom: '1px solid #E2E8F0', transition: 'background 0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = '#F8FAFC'} onMouseOut={(e) => e.currentTarget.style.background = 'white'}>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#64748B', fontWeight: '500' }}>{idx + 1}</td>
                    <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: '600', color: '#0F172A' }}>{act.action}</td>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#64748B', fontWeight: '500' }}>{act.type}</td>
                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#64748B' }}>{act.time}</td>
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', background: act.status === 'Completed' || act.status === 'Active' ? '#ECFDF5' : '#FEF3C7', color: act.status === 'Completed' || act.status === 'Active' ? '#059669' : '#D97706' }}>
                        {act.status === 'Completed' || act.status === 'Active' ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                        {act.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
      
      {/* Permitted Sections for Employee OR Plan Details for Owners */}
      {currentUser?.role === 'employee' ? (
        <div style={{ marginTop: '24px', background: 'white', borderRadius: '16px', border: '1px solid #E2E8F0', padding: '28px 32px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShieldCheck size={22} />
              </div>
              <div>
                <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0F172A', margin: 0 }}>My Workspace Access</h2>
                <p style={{ margin: '2px 0 0 0', fontSize: '13px', color: '#64748B' }}>Quick shortcuts to your permitted operational modules</p>
              </div>
            </div>
            <span style={{ fontSize: '12px', fontWeight: '700', color: '#2563EB', background: '#EFF6FF', padding: '4px 12px', borderRadius: '20px', border: '1px solid #BFDBFE' }}>
              {modules.length} Authorized Sections
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
            {modules.includes('products_services') && currentUser?.businessOfferingType !== 'service' && (
              <div 
                onClick={() => navigate('/tenant/products')} 
                style={{ padding: '18px 20px', borderRadius: '12px', border: '1px solid #E2E8F0', background: '#F8FAFC', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '14px' }} 
                onMouseOver={e => { e.currentTarget.style.background = '#EFF6FF'; e.currentTarget.style.borderColor = '#BFDBFE'; }} 
                onMouseOut={e => { e.currentTarget.style.background = '#F8FAFC'; e.currentTarget.style.borderColor = '#E2E8F0'; }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#DBEAFE', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Package size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A' }}>Products</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>Inventory catalog & pricing</div>
                </div>
              </div>
            )}

            {modules.includes('products_services') && currentUser?.businessOfferingType !== 'product' && (
              <div 
                onClick={() => navigate('/tenant/services')} 
                style={{ padding: '18px 20px', borderRadius: '12px', border: '1px solid #E2E8F0', background: '#F8FAFC', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '14px' }} 
                onMouseOver={e => { e.currentTarget.style.background = '#FAF5FF'; e.currentTarget.style.borderColor = '#DDD6FE'; }} 
                onMouseOut={e => { e.currentTarget.style.background = '#F8FAFC'; e.currentTarget.style.borderColor = '#E2E8F0'; }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#EDE9FE', color: '#7C3AED', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Wrench size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A' }}>Services</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>Service catalog & rates</div>
                </div>
              </div>
            )}

            {modules.includes('inventory') && (
              <div 
                onClick={() => navigate('/tenant/inventory')} 
                style={{ padding: '18px 20px', borderRadius: '12px', border: '1px solid #E2E8F0', background: '#F8FAFC', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '14px' }} 
                onMouseOver={e => { e.currentTarget.style.background = '#ECFEFF'; e.currentTarget.style.borderColor = '#A5F3FC'; }} 
                onMouseOut={e => { e.currentTarget.style.background = '#F8FAFC'; e.currentTarget.style.borderColor = '#E2E8F0'; }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#CFFAFE', color: '#0891B2', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Archive size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A' }}>Stock / Inventory</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>Stock records & adjustments</div>
                </div>
              </div>
            )}

            {modules.includes('purchases') && (
              <div 
                onClick={() => navigate('/tenant/purchases')} 
                style={{ padding: '18px 20px', borderRadius: '12px', border: '1px solid #E2E8F0', background: '#F8FAFC', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '14px' }} 
                onMouseOver={e => { e.currentTarget.style.background = '#F5F3FF'; e.currentTarget.style.borderColor = '#DDD6FE'; }} 
                onMouseOut={e => { e.currentTarget.style.background = '#F8FAFC'; e.currentTarget.style.borderColor = '#E2E8F0'; }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#EDE9FE', color: '#7C3AED', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <ShoppingCart size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A' }}>Purchases</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>Vendor purchase logs</div>
                </div>
              </div>
            )}

            {modules.includes('sales') && (
              <div 
                onClick={() => navigate('/tenant/sales')} 
                style={{ padding: '18px 20px', borderRadius: '12px', border: '1px solid #E2E8F0', background: '#F8FAFC', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '14px' }} 
                onMouseOver={e => { e.currentTarget.style.background = '#ECFDF5'; e.currentTarget.style.borderColor = '#A7F3D0'; }} 
                onMouseOut={e => { e.currentTarget.style.background = '#F8FAFC'; e.currentTarget.style.borderColor = '#E2E8F0'; }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#D1FAE5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <TrendingUp size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A' }}>Billing & Sales</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>Customer billing counter</div>
                </div>
              </div>
            )}

            {modules.includes('attendance') && (
              <div 
                onClick={() => navigate('/tenant/attendance')} 
                style={{ padding: '18px 20px', borderRadius: '12px', border: '1px solid #E2E8F0', background: '#F8FAFC', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '14px' }} 
                onMouseOver={e => { e.currentTarget.style.background = '#EEF2FF'; e.currentTarget.style.borderColor = '#C7D2FE'; }} 
                onMouseOut={e => { e.currentTarget.style.background = '#F8FAFC'; e.currentTarget.style.borderColor = '#E2E8F0'; }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#E0E7FF', color: '#4F46E5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Clock size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A' }}>Attendance</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>Check in & shift logs</div>
                </div>
              </div>
            )}

            {modules.includes('leaves') && (
              <div 
                onClick={() => navigate('/tenant/leaves')} 
                style={{ padding: '18px 20px', borderRadius: '12px', border: '1px solid #E2E8F0', background: '#F8FAFC', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '14px' }} 
                onMouseOver={e => { e.currentTarget.style.background = '#FFF7ED'; e.currentTarget.style.borderColor = '#FFEDD5'; }} 
                onMouseOut={e => { e.currentTarget.style.background = '#F8FAFC'; e.currentTarget.style.borderColor = '#E2E8F0'; }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#FFEDD5', color: '#EA580C', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Calendar size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A' }}>Leaves & Permissions</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>Apply & manage time off</div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div style={{ marginTop: '24px', background: '#0F172A', borderRadius: '16px', padding: '32px', color: 'white', position: 'relative', overflow: 'hidden', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.2)' }}>
          {/* Decorative background circle */}
          <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(37, 99, 235, 0.2)', filter: 'blur(30px)' }}></div>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', position: 'relative', zIndex: 1, flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CreditCard size={20} color="#60A5FA" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <h2 style={{ fontSize: '18px', fontWeight: '700', margin: 0 }}>
                    {isReuploadRequested
                      ? 'Subscription Verification — Reupload Requested'
                      : isPendingApproval
                      ? 'Subscription Verification — Pending Approval'
                      : 'Active Workspace Subscription'}
                  </h2>
                  {isReuploadRequested && (
                    <span style={{ fontSize: '11px', fontWeight: '700', background: 'rgba(139, 92, 246, 0.25)', color: '#DDD6FE', padding: '2px 9px', borderRadius: '12px', border: '1px solid rgba(167, 139, 250, 0.4)' }}>
                      Action Required
                    </span>
                  )}
                  {isPendingApproval && (
                    <span style={{ fontSize: '11px', fontWeight: '700', background: 'rgba(245, 158, 11, 0.2)', color: '#FDE68A', padding: '2px 9px', borderRadius: '12px', border: '1px solid rgba(251, 191, 36, 0.35)' }}>
                      Under Admin Review
                    </span>
                  )}
                </div>
                <span style={{ fontSize: '12px', color: '#94A3B8' }}>
                  {currentUser?.subscription?.billingCycle === 'Annual' ? 'Annual Subscription (365 Days Validity)' : 'Monthly Subscription (30 Days Validity)'}
                </span>
              </div>
            </div>

            {currentUser?.subscription?.validUntil && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(37, 99, 235, 0.2)', border: '1px solid rgba(96, 165, 250, 0.3)', padding: '6px 14px', borderRadius: '20px', fontSize: '13px' }}>
                <Clock size={15} color="#93C5FD" />
                <span style={{ color: '#E2E8F0' }}>
                  Valid Until: <strong style={{ color: '#60A5FA' }}>{new Date(currentUser.subscription.validUntil).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</strong>
                </span>
              </div>
            )}
          </div>

          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '24px' }}>
            <div>
              <p style={{ color: '#94A3B8', fontSize: '14px', marginBottom: '4px' }}>Current Subscribed Plan</p>
              <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>
                {currentUser?.subscription?.planName || pricingPlan?.customerType || `Type ${tenantType} Plan`}
              </h3>
              <p style={{ color: '#CBD5E1', fontSize: '14px', maxWidth: '420px', margin: 0 }}>
                {pricingPlan?.description || 'Your workspace is active with full access to permitted business operations and staff management.'}
              </p>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                <span style={{ fontSize: '42px', fontWeight: '800', letterSpacing: '-1px' }}>
                  ₹{(currentUser?.subscription?.amount || pricingPlan?.amount || 1000).toLocaleString()}
                </span>
                <span style={{ color: '#94A3B8', fontSize: '15px', fontWeight: '500' }}>
                  /{currentUser?.subscription?.billingCycle === 'Annual' ? 'yr' : 'mo'}
                </span>
              </div>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => setShowRenewalModal(true)}
                  style={{ padding: '12px 22px', background: '#2563EB', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '700', fontSize: '14px', cursor: 'pointer', transition: 'background 0.2s', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Sparkles size={16} /> Repurchase / Renew
                </button>
                <button
                  onClick={() => navigate('/tenant/billing')}
                  style={{ padding: '12px 20px', background: 'rgba(255, 255, 255, 0.1)', color: 'white', border: '1px solid rgba(255, 255, 255, 0.2)', borderRadius: '10px', fontWeight: '600', fontSize: '14px', cursor: 'pointer' }}
                >
                  Manage Billing
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <SubscriptionRenewalModal
        isOpen={showRenewalModal}
        onClose={() => setShowRenewalModal(false)}
        prefillEmailOrPhone={currentUser?.email || currentUser?.phone || ''}
        currentPlanId={currentUser?.subscription?.planId || (currentUser?.businessType ? `tier-${currentUser.businessType}` : 'tier-1')}
        currentPlanName={currentUser?.subscription?.planName || ''}
        businessType={currentUser?.businessType || tenantType}
        onSuccess={(data) => {
          if (data?.user) setCurrentUser(data.user);
          setShowRenewalModal(false);
        }}
      />

      {/* Reupload Payment Proof Modal */}
      {showReuploadModal && createPortal(
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(241, 245, 249, 0.6)',
          backdropFilter: 'blur(3px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '18px',
            border: '1px solid #E2E8F0',
            maxWidth: '500px',
            width: '100%',
            padding: '26px',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.14)',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#7C3AED' }}>
                <Upload size={22} />
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>
                  Reupload Payment Proof
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowReuploadModal(false)}
                style={{ background: '#F1F5F9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569' }}
              >
                <X size={16} />
              </button>
            </div>

            {(currentUser?.paymentProof?.reuploadReason || currentUser?.paymentProof?.rejectionReason) && (
              <div style={{ background: '#F5F3FF', border: '1px solid #DDD6FE', borderRadius: '10px', padding: '12px 14px', fontSize: '13px', color: '#5B21B6', marginBottom: '16px', lineHeight: '1.5' }}>
                <strong>Admin Note:</strong>{' '}
                {currentUser?.paymentProof?.reuploadReason || currentUser?.paymentProof?.rejectionReason}
              </div>
            )}

            {currentUser?.paymentProof?.proofUrl && (
              <div style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '9px', padding: '8px 12px', fontSize: '12px' }}>
                <span style={{ color: '#64748B', fontWeight: '600' }}>Previously Uploaded Proof</span>
                <a
                  href={currentUser.paymentProof.proofUrl.startsWith('http') ? currentUser.paymentProof.proofUrl : `${import.meta.env.VITE_API_URL}${currentUser.paymentProof.proofUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#2563EB', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}
                >
                  <Eye size={14} /> View Current Proof
                </a>
              </div>
            )}

            {reuploadError && (
              <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#B91C1C', padding: '10px 12px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', marginBottom: '14px' }}>
                {reuploadError}
              </div>
            )}

            <form onSubmit={handleSubmitReupload}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>
                  UPI Reference / UTR Number
                </label>
                <input
                  type="text"
                  value={reuploadUtr}
                  onChange={(e) => setReuploadUtr(e.target.value)}
                  placeholder="Enter 12-digit UTR / Transaction ID"
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '9px',
                    border: '1px solid #CBD5E1',
                    fontSize: '13.5px',
                    fontFamily: 'monospace',
                    boxSizing: 'border-box',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>
                  Upload Clear Payment Screenshot or PDF Receipt *
                </label>
                <label style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '22px 16px',
                  borderRadius: '12px',
                  border: '2px dashed #C4B5FD',
                  background: '#FAF5FF',
                  cursor: 'pointer',
                  textAlign: 'center'
                }}>
                  <Upload size={24} color="#7C3AED" />
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#5B21B6' }}>
                    {reuploadFile ? reuploadFile.name : 'Click to choose screenshot or PDF (Max 15MB)'}
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#64748B' }}>
                    Make sure the UTR number, amount, and payment status are clearly visible
                  </div>
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleReuploadFileChange}
                    style={{ display: 'none' }}
                  />
                </label>

                {reuploadPreview && (
                  <div style={{ marginTop: '12px', textAlign: 'center', background: '#F8FAFC', padding: '10px', borderRadius: '10px', border: '1px solid #E2E8F0' }}>
                    <img
                      src={reuploadPreview}
                      alt="New payment proof preview"
                      style={{ maxWidth: '100%', maxHeight: '180px', borderRadius: '8px', objectFit: 'contain' }}
                    />
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowReuploadModal(false)}
                  disabled={reuploadLoading}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '9px',
                    border: '1px solid #CBD5E1',
                    background: '#F1F5F9',
                    color: '#475569',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={reuploadLoading}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '9px',
                    border: 'none',
                    background: '#7C3AED',
                    color: 'white',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: reuploadLoading ? 'not-allowed' : 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px'
                  }}
                >
                  {reuploadLoading ? <><RefreshCw size={15} className="animate-spin" /> Uploading...</> : <><Upload size={15} /> Submit New Proof</>}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* Manage Social & Website Links Modal */}
      {showSocialModal && createPortal(
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(241, 245, 249, 0.6)',
          backdropFilter: 'blur(3px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '18px',
            border: '1px solid #E2E8F0',
            maxWidth: '580px',
            width: '100%',
            padding: '26px',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.14)',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>
                Website & Social Media Links
              </h3>
              <button
                type="button"
                onClick={() => setShowSocialModal(false)}
                style={{ background: '#F1F5F9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569' }}
              >
                <X size={16} />
              </button>
            </div>

            {socialError && (
              <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#B91C1C', padding: '10px 12px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', marginBottom: '14px' }}>
                {socialError}
              </div>
            )}

            <form onSubmit={handleSaveSocialLinks} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <SocialLinksInputs
                value={socialForm}
                onChange={setSocialForm}
                maxLinks={5}
                title="Connected Channels (Pro — All 5)"
              />

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowSocialModal(false)}
                  disabled={socialSaving}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '9px',
                    border: '1px solid #CBD5E1',
                    background: '#F1F5F9',
                    color: '#475569',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={socialSaving}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '9px',
                    border: 'none',
                    background: '#2563EB',
                    color: 'white',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: socialSaving ? 'not-allowed' : 'pointer'
                  }}
                >
                  {socialSaving ? 'Saving...' : 'Save Links'}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
};

export default TenantDashboard;