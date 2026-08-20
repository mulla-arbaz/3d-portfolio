import type { ContactFormData } from '@/types/portfolio';

const ENDPOINT = 'https://api.web3forms.com/submit';
const REQUEST_TIMEOUT_MS = 15_000;

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
};

export async function sendPortfolioInquiry(form: ContactFormData): Promise<void> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
    throw new Error('The email form is not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY to your .env file.');
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New portfolio inquiry from ${form.name.trim()}`,
        from_name: 'Arbaz Mulla Portfolio',
        replyto: form.email.trim(),
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim() || 'Not provided',
        project_type: form.projectType,
        message: form.message.trim(),
        botcheck: form.website,
      }),
    });

    const result = await response.json() as Web3FormsResponse;
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Your message could not be sent. Please try again.');
    }
  } catch (error: unknown) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('The request timed out. Please check your connection and try again.');
    }
    throw error instanceof Error ? error : new Error('Your message could not be sent. Please try again.');
  } finally {
    window.clearTimeout(timeout);
  }
}
