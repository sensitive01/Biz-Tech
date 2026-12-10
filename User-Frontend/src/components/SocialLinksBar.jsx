import React from 'react';
import { Pencil, Plus } from 'lucide-react';

export const SOCIAL_PLATFORMS = [
  {
    key: 'youtube',
    label: 'YouTube',
    placeholder: 'https://youtube.com/@yourchannel',
    color: '#FF0000',
    bg: '#FEF2F2',
    border: '#FECACA',
    icon: (size = 18) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    )
  },
  {
    key: 'facebook',
    label: 'Facebook',
    placeholder: 'https://facebook.com/yourpage',
    color: '#1877F2',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    icon: (size = 18) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    )
  },
  {
    key: 'instagram',
    label: 'Instagram',
    placeholder: 'https://instagram.com/yourhandle',
    color: '#E4405F',
    bg: '#FDF2F8',
    border: '#FBCFE8',
    icon: (size = 18) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    )
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    placeholder: 'https://linkedin.com/company/yourbusiness',
    color: '#0A66C2',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    icon: (size = 18) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    )
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    placeholder: 'Number (e.g. 9876543210) or https://wa.me/...',
    color: '#16A34A',
    bg: '#F0FDF4',
    border: '#BBF7D0',
    icon: (size = 18) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.484-5.266-4.688-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.344-.297.516-.156.172-.313.391-.453.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.156.484.219.563.344.078.125.078.734-.172 1.438z" />
      </svg>
    )
  }
];

export const formatSocialHref = (key, rawValue) => {
  const val = (rawValue || '').trim();
  if (!val) return '';
  if (key === 'whatsapp') {
    if (val.startsWith('http://') || val.startsWith('https://')) return val;
    const digits = val.replace(/\D/g, '');
    if (!digits) return '';
    const fullDigits = digits.length === 10 ? `91${digits}` : digits;
    return `https://wa.me/${fullDigits}`;
  }
  if (val.startsWith('http://') || val.startsWith('https://')) return val;
  return `https://${val}`;
};

export const countFilledSocialLinks = (socialLinks = {}) => {
  return SOCIAL_PLATFORMS.reduce((acc, p) => {
    return acc + ((socialLinks?.[p.key] || '').trim() ? 1 : 0);
  }, 0);
};

/**
 * Clickable social/website icons bar shown on User Dashboards & Profiles.
 */
export const SocialLinksBar = ({
  socialLinks = {},
  isOwner = false,
  onManage = null,
  iconSize = 18
}) => {
  const activePlatforms = SOCIAL_PLATFORMS.filter(
    (p) => Boolean((socialLinks?.[p.key] || '').trim())
  );

  if (activePlatforms.length === 0 && !isOwner) {
    return null;
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
      {activePlatforms.map((platform) => {
        const href = formatSocialHref(platform.key, socialLinks[platform.key]);
        return (
          <a
            key={platform.key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={`${platform.label}: ${socialLinks[platform.key]}`}
            aria-label={platform.label}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: platform.bg,
              color: platform.color,
              border: `1px solid ${platform.border}`,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 10px rgba(15, 23, 42, 0.1)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(15, 23, 42, 0.05)';
            }}
          >
            {platform.icon(iconSize)}
          </a>
        );
      })}

      {isOwner && onManage && (
        <button
          type="button"
          onClick={onManage}
          title={activePlatforms.length > 0 ? 'Edit social & website links' : 'Add YouTube, Facebook, Instagram, LinkedIn or WhatsApp links'}
          style={{
            height: '36px',
            padding: '0 12px',
            borderRadius: '10px',
            border: '1px dashed #CBD5E1',
            background: 'white',
            color: '#475569',
            fontSize: '12.5px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.15s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.borderColor = '#2563EB';
            e.currentTarget.style.color = '#2563EB';
            e.currentTarget.style.background = '#EFF6FF';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.borderColor = '#CBD5E1';
            e.currentTarget.style.color = '#475569';
            e.currentTarget.style.background = 'white';
          }}
        >
          {activePlatforms.length > 0 ? <Pencil size={13} /> : <Plus size={14} />}
          <span>{activePlatforms.length > 0 ? 'Edit Links' : 'Add Social Links'}</span>
        </button>
      )}
    </div>
  );
};

/**
 * Form inputs for YouTube, Facebook, Instagram, LinkedIn, WhatsApp.
 * Enforces maxLinks (2 for Free Registration, 5 for Pro Registration).
 */
export const SocialLinksInputs = ({
  value = {},
  onChange,
  maxLinks = 5,
  title = 'Website & Social Media Links',
  subtitle
}) => {
  const filledCount = countFilledSocialLinks(value);
  const isFreeLimited = maxLinks < SOCIAL_PLATFORMS.length;

  const handleFieldChange = (key, rawVal) => {
    const next = {
      youtube: value.youtube || '',
      facebook: value.facebook || '',
      instagram: value.instagram || '',
      linkedin: value.linkedin || '',
      whatsapp: value.whatsapp || '',
      [key]: rawVal
    };
    const nextCount = countFilledSocialLinks(next);
    if (nextCount > maxLinks) {
      return;
    }
    onChange(next);
  };

  return (
    <div style={{
      background: '#F8FAFC',
      padding: '16px',
      borderRadius: '14px',
      border: '1px solid #E2E8F0'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px',
        marginBottom: '6px'
      }}>
        <div style={{ fontSize: '13.5px', fontWeight: '700', color: '#0F172A' }}>
          {title}
        </div>
        <span style={{
          fontSize: '11.5px',
          fontWeight: '700',
          padding: '3px 10px',
          borderRadius: '14px',
          background: isFreeLimited ? '#FEF3C7' : '#EFF6FF',
          color: isFreeLimited ? '#B45309' : '#2563EB',
          border: isFreeLimited ? '1px solid #FDE68A' : '1px solid #BFDBFE'
        }}>
          {isFreeLimited
            ? `${filledCount} / ${maxLinks} Selected (Free Plan — Any 2)`
            : `${filledCount} / ${maxLinks} Connected (Pro Plan — All 5)`}
        </span>
      </div>

      <p style={{ margin: '0 0 14px 0', fontSize: '12px', color: '#64748B' }}>
        {subtitle || (isFreeLimited
          ? 'Free registration allows adding any 2 links from YouTube, Facebook, Instagram, LinkedIn, or WhatsApp. Upgrade to Pro to unlock all 5.'
          : 'Add your YouTube, Facebook, Instagram, LinkedIn, and WhatsApp links — they will appear as quick icons on your dashboard.')}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '12px' }}>
        {SOCIAL_PLATFORMS.map((platform) => {
          const currentVal = value?.[platform.key] || '';
          const isFilled = Boolean(currentVal.trim());
          const isLockedByLimit = isFreeLimited && !isFilled && filledCount >= maxLinks;

          return (
            <div key={platform.key}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                fontWeight: '600',
                color: isLockedByLimit ? '#94A3B8' : '#334155',
                marginBottom: '4px'
              }}>
                <span style={{ color: isLockedByLimit ? '#94A3B8' : platform.color, display: 'inline-flex', alignItems: 'center' }}>
                  {platform.icon(14)}
                </span>
                <span>{platform.label}</span>
              </label>
              <div style={{ position: 'relative' }}>
                <span style={{
                  position: 'absolute',
                  left: '11px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: isLockedByLimit ? '#CBD5E1' : platform.color,
                  display: 'inline-flex',
                  pointerEvents: 'none'
                }}>
                  {platform.icon(15)}
                </span>
                <input
                  type="text"
                  disabled={isLockedByLimit}
                  placeholder={isLockedByLimit ? 'Limit of 2 links reached' : platform.placeholder}
                  value={currentVal}
                  onChange={(e) => handleFieldChange(platform.key, e.target.value)}
                  style={{
                    width: '100%',
                    height: '38px',
                    padding: '0 10px 0 34px',
                    borderRadius: '8px',
                    border: isFilled ? `1.5px solid ${platform.border}` : '1px solid #CBD5E1',
                    fontSize: '12.5px',
                    background: isLockedByLimit ? '#F1F5F9' : 'white',
                    color: isLockedByLimit ? '#94A3B8' : '#0F172A',
                    cursor: isLockedByLimit ? 'not-allowed' : 'text',
                    boxSizing: 'border-box',
                    outline: 'none'
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
