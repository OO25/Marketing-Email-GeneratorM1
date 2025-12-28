export function generateEmail(template, data) {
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
