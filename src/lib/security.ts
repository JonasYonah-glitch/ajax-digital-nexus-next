/**
 * Security utilities for input validation and sanitization
 * Prevents XSS, SQL injection, and other common attacks
 */

// HTML entities to escape
const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;',
  '/': '&#x2F;',
  '`': '&#x60;',
  '=': '&#x3D;',
};

/**
 * Escape HTML special characters to prevent XSS
 */
export function escapeHtml(str: string): string {
  if (!str || typeof str !== 'string') return '';
  return str.replace(/[&<>"'`=/]/g, (char) => HTML_ENTITIES[char] || char);
}

/**
 * Sanitize a string for safe display (removes dangerous patterns)
 */
export function sanitizeString(input: string): string {
  if (!input || typeof input !== 'string') return '';

  return input
    // Remove script tags and content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // Remove event handlers
    .replace(/on\w+\s*=\s*["'][^"']*["']/gi, '')
    // Remove javascript: URLs
    .replace(/javascript:/gi, '')
    // Remove data: URLs (potential for malicious content)
    .replace(/data:[^,]*,/gi, '')
    // Trim whitespace
    .trim();
}

/**
 * Validate and sanitize a slug
 */
export function sanitizeSlug(slug: string): string {
  if (!slug || typeof slug !== 'string') return '';

  return slug
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .replace(/[^a-z0-9-]/g, '-') // Only allow lowercase, numbers, hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .replace(/^-|-$/g, '') // Remove leading/trailing hyphens
    .slice(0, 200); // Limit length
}

/**
 * Validate UUID format
 */
export function isValidUUID(id: string): boolean {
  if (!id || typeof id !== 'string') return false;
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 254;
}

/**
 * Validate URL format (only allow http/https)
 */
export function isValidUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * Sanitize URL (ensure it's a safe URL)
 */
export function sanitizeUrl(url: string): string {
  if (!url || typeof url !== 'string') return '';

  // Only allow http/https URLs
  if (!isValidUrl(url)) return '';

  try {
    const parsed = new URL(url);
    // Remove potentially dangerous parameters
    parsed.searchParams.delete('javascript');
    return parsed.toString();
  } catch {
    return '';
  }
}

/**
 * Validate and limit array of strings (tags)
 */
export function sanitizeTags(tags: unknown): string[] {
  if (!Array.isArray(tags)) return [];

  return tags
    .filter((tag): tag is string => typeof tag === 'string')
    .map(tag => sanitizeString(tag).slice(0, 50)) // Limit tag length
    .filter(tag => tag.length > 0)
    .slice(0, 20); // Limit number of tags
}

/**
 * Validate content length
 */
export function validateContentLength(content: string, maxLength: number): boolean {
  if (!content || typeof content !== 'string') return false;
  return content.length <= maxLength;
}

/**
 * Rate limiting check (returns true if should block)
 * Uses localStorage for client-side rate limiting
 */
export function isRateLimited(action: string, maxAttempts: number = 5, windowMs: number = 60000): boolean {
  // Skip rate limiting on server-side (SSR/SSG)
  if (typeof window === 'undefined') return false;

  const key = `ratelimit_${action}`;
  const now = Date.now();

  try {
    const stored = localStorage.getItem(key);
    const data = stored ? JSON.parse(stored) : { attempts: [], windowStart: now };

    // Clean old attempts outside window
    data.attempts = data.attempts.filter((time: number) => now - time < windowMs);

    if (data.attempts.length >= maxAttempts) {
      return true; // Rate limited
    }

    // Add current attempt
    data.attempts.push(now);
    localStorage.setItem(key, JSON.stringify(data));

    return false;
  } catch {
    return false; // If storage fails, allow the action
  }
}

/**
 * Content Security Policy nonce generator
 */
export function generateNonce(): string {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}
