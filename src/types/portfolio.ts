export interface Project {
  no: string;
  title: string;
  type: string;
  status: 'LIVE' | 'STAGING';
  summary: string;
  tags: string[];
  metric: string;
  metricLabel: string;
  className: 'aciana' | 'revamp' | 'lms';
}

export interface Experience {
  period: string;
  company: string;
  role: string;
  place: string;
  detail: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
  website: string;
}

export type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';
