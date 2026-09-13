/**
 * Robust, extensible contact form handler.
 * Integrated with Web3Forms / Web3Server API key support via .env.
 * Seamlessly falls back to mailto client if no key is configured,
 * ensuring messages are never lost.
 */

export const validateContactForm = (formData) => {
  const errors = {};

  if (!formData.name?.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!formData.email?.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!formData.subject?.trim()) {
    errors.subject = 'Please enter a subject.';
  }

  if (!formData.message?.trim()) {
    errors.message = 'Please enter a message.';
  } else if (formData.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const submitContactForm = async (formData) => {
  // Check for Web3Forms / Web3Server API Key in .env
  const apiKey =
    import.meta.env.VITE_WEB3SERVER_API_KEY ||
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
    import.meta.env.VITE_WEB3FORMS_KEY;

  const customEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

  // 1. Direct Web3Forms submission if API Key is set in .env
  if (apiKey && apiKey.trim() && apiKey.trim() !== 'your_api_key_here') {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: apiKey.trim(),
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          from_name: `${formData.name.trim()} (Dinesh N. Portfolio)`
        })
      });

      const data = await response.json();

      if (response.status === 200 && data.success) {
        return {
          success: true,
          mode: 'web3forms',
          message: 'Message Sent ✓'
        };
      } else {
        throw new Error(data.message || 'Web3Forms submission failed');
      }
    } catch (err) {
      console.warn('Web3Forms submission error, falling back to email client:', err);
    }
  }

  // 2. Custom endpoint if defined
  if (customEndpoint && customEndpoint.trim()) {
    try {
      const response = await fetch(customEndpoint.trim(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim()
        })
      });

      if (!response.ok) {
        throw new Error('Custom endpoint rejected submission');
      }

      return {
        success: true,
        mode: 'backend',
        message: 'Message Sent ✓'
      };
    } catch (err) {
      console.warn('Backend endpoint failed, falling back to email client:', err);
    }
  }

  // 3. Fallback: Prepare authentic draft via mail client so message is never lost
  await new Promise((resolve) => setTimeout(resolve, 800)); // Smooth UX transition

  const mailSubject = encodeURIComponent(`[Portfolio] ${formData.subject.trim()}`);
  const mailBody = encodeURIComponent(
    `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
  );
  const mailtoUrl = `mailto:dineshn060629@gmail.com?subject=${mailSubject}&body=${mailBody}`;

  window.open(mailtoUrl, '_blank', 'noopener,noreferrer');

  return {
    success: true,
    mode: 'mailto',
    message: 'Message Prepared ✓'
  };
};
