import { EmailTemplate, EmailData } from '../templates/emailTemplates';

export function generateEmail(template: EmailTemplate | null, data: Partial<EmailData>): string {
  if (!template || !template.template) {
    return '<p>Please select a template</p>';
  }

  return template.template({
    title: data.title || '',
    description: data.description || '',
    ctaText: data.ctaText || '',
    companyName: data.companyName || '',
    discount: data.discount || '',
    images: data.images || []
  });
}
