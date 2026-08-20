import { useState, type ChangeEvent, type FormEvent } from 'react';
import { sendPortfolioInquiry } from '@/services/web3Forms';
import type { ContactFormData, SubmissionStatus } from '@/types/portfolio';

const initialForm: ContactFormData = {
  name:'', email:'', company:'', projectType:'Frontend development', message:'', website:'',
};

export function useContactForm() {
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [message, setMessage] = useState('Your message will be sent directly to my email.');

  const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
    if (status !== 'idle') {
      setStatus('idle');
      setMessage('Your message will be sent directly to my email.');
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.website || status === 'submitting') return;

    setStatus('submitting');
    setMessage('Sending your message…');

    try {
      await sendPortfolioInquiry(form);
      setForm(initialForm);
      setStatus('success');
      setMessage('Thanks — your message was sent successfully. I’ll get back to you soon.');
    } catch (error: unknown) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Your message could not be sent. Please try again.');
    }
  };

  return { form, status, message, update, submit };
}
