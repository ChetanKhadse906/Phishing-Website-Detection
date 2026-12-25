const validator = require('validator');

/**
 * Normalizes and validates a given website URL.
 * Accepts URLs with or without http/https protocol prefix.
 *
 * @param {string} rawUrl - The user submitted URL string
 * @returns {{ isValid: boolean, normalizedUrl?: string, error?: string }}
 */
const validateAndNormalizeUrl = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { isValid: false, error: 'Website URL is required' };
  }

  let trimmed = rawUrl.trim();

  // If user enters "example.com" or "www.example.com", add https:// for standard validation
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = 'https://' + trimmed;
  }

  const isValid = validator.isURL(trimmed, {
    protocols: ['http', 'https'],
    require_protocol: true,
    require_valid_protocol: true,
    require_host: true,
    require_port: false,
    allow_underscores: false,
    allow_trailing_dot: false,
    allow_protocol_relative_urls: false,
  });

  if (!isValid) {
    return {
      isValid: false,
      error: 'Please enter a valid website URL (e.g. https://example.com)',
    };
  }

  return {
    isValid: true,
    normalizedUrl: trimmed,
  };
};

module.exports = {
  validateAndNormalizeUrl,
};
