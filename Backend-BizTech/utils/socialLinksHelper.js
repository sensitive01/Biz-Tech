/**
 * Shared helper for validating and normalizing social & website links.
 * Supports: YouTube, Facebook, Instagram, LinkedIn, WhatsApp.
 * Free registrations (`free_business`, `free_career`) may save up to 2 links;
 * Pro registrations (`pro_business`) may save all 5 links.
 */

const SOCIAL_LINK_KEYS = ['youtube', 'facebook', 'instagram', 'linkedin', 'whatsapp'];
const FREE_PLAN_MAX_LINKS = 2;

const sanitizeSocialLinks = (raw = {}, accountType = 'pro_business') => {
  const source = (raw && typeof raw === 'object') ? raw : {};
  const sanitized = {
    youtube: '',
    facebook: '',
    instagram: '',
    linkedin: '',
    whatsapp: ''
  };

  let filledCount = 0;
  for (const key of SOCIAL_LINK_KEYS) {
    const val = typeof source[key] === 'string' ? source[key].trim() : '';
    sanitized[key] = val;
    if (val) filledCount += 1;
  }

  const isFree = accountType === 'free_business' || accountType === 'free_career';
  const maxAllowed = isFree ? FREE_PLAN_MAX_LINKS : SOCIAL_LINK_KEYS.length;

  if (filledCount > maxAllowed) {
    return {
      ok: false,
      error: `Free accounts can add up to ${FREE_PLAN_MAX_LINKS} social/website links. Upgrade to Pro to add all 5 links.`,
      socialLinks: sanitized,
      filledCount,
      maxAllowed
    };
  }

  return {
    ok: true,
    socialLinks: sanitized,
    filledCount,
    maxAllowed
  };
};

module.exports = {
  SOCIAL_LINK_KEYS,
  FREE_PLAN_MAX_LINKS,
  sanitizeSocialLinks
};
