export interface EmailData {
  title: string;
  description: string;
  ctaText: string;
  companyName: string;
  discount: string;
  images: Array<{ url: string; name: string; file: File }>;
}

export interface EmailTemplate {
  id: string;
  name: string;
  description: string;
  template: (data: EmailData) => string;
}

export const templates: EmailTemplate[] = [
  {
    id: 'product-launch',
    name: 'Product Launch',
    description: 'Announce a new product with images and description',
    template: (data: EmailData) => `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; }
          .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; }
          .header { background-color: #4F46E5; color: white; padding: 40px 20px; text-align: center; }
          .content { padding: 40px 20px; }
          .image-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin: 20px 0; }
          .image-grid img { width: 100%; height: 200px; object-fit: cover; border-radius: 8px; }
          .cta-button { display: inline-block; background-color: #4F46E5; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { background-color: #f9f9f9; padding: 20px; text-align: center; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>${data.title || 'New Product Launch'}</h1>
          </div>
          <div class="content">
            <p style="font-size: 16px; line-height: 1.6; color: #333;">
              ${data.description || 'Check out our exciting new product!'}
            </p>
            ${data.images.length > 0 ? `
              <div class="image-grid">
                ${data.images.map(img => `<img src="${img.url}" alt="Product image" />`).join('')}
              </div>
            ` : ''}
            <div style="text-align: center;">
              <a href="#" class="cta-button">${data.ctaText || 'Learn More'}</a>
            </div>
          </div>
          <div class="footer">
            <p>${data.companyName || 'Your Company'}</p>
            <p>© 2025 All rights reserved</p>
          </div>
        </div>
      </body>
      </html>
    `
  },
  {
    id: 'newsletter',
    name: 'Newsletter',
    description: 'Share updates and news with your audience',
    template: (data: EmailData) => `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; }
          .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; }
          .header { background-color: #10B981; color: white; padding: 30px 20px; text-align: center; }
          .content { padding: 40px 20px; }
          .feature-image { width: 100%; max-height: 300px; object-fit: cover; margin: 20px 0; border-radius: 8px; }
          .text-content { font-size: 16px; line-height: 1.8; color: #333; }
          .footer { background-color: #f9f9f9; padding: 20px; text-align: center; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>${data.title || 'Newsletter'}</h1>
          </div>
          <div class="content">
            ${data.images.length > 0 ? `<img src="${data.images[0].url}" alt="Featured" class="feature-image" />` : ''}
            <div class="text-content">
              <p>${data.description || 'Your newsletter content goes here.'}</p>
            </div>
          </div>
          <div class="footer">
            <p>${data.companyName || 'Your Company'}</p>
            <p>© 2025 All rights reserved</p>
          </div>
        </div>
      </body>
      </html>
    `
  },
  {
    id: 'promotional',
    name: 'Promotional Offer',
    description: 'Promote special deals and discounts',
    template: (data: EmailData) => `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; }
          .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; }
          .header { background-color: #EF4444; color: white; padding: 40px 20px; text-align: center; }
          .badge { background-color: #FCD34D; color: #92400E; padding: 10px 20px; border-radius: 20px; display: inline-block; font-weight: bold; margin: 10px 0; }
          .content { padding: 40px 20px; text-align: center; }
          .promo-image { width: 100%; max-width: 400px; height: auto; margin: 20px 0; border-radius: 8px; }
          .cta-button { display: inline-block; background-color: #EF4444; color: white; padding: 15px 40px; text-decoration: none; border-radius: 5px; margin: 20px 0; font-size: 18px; font-weight: bold; }
          .footer { background-color: #f9f9f9; padding: 20px; text-align: center; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>${data.title || 'Special Offer'}</h1>
            <div class="badge">${data.discount || '50% OFF'}</div>
          </div>
          <div class="content">
            <p style="font-size: 18px; line-height: 1.6; color: #333;">
              ${data.description || 'Don\'t miss this limited time offer!'}
            </p>
            ${data.images.length > 0 ? `<img src="${data.images[0].url}" alt="Promo" class="promo-image" />` : ''}
            <a href="#" class="cta-button">${data.ctaText || 'Shop Now'}</a>
          </div>
          <div class="footer">
            <p>${data.companyName || 'Your Company'}</p>
            <p>© 2025 All rights reserved</p>
          </div>
        </div>
      </body>
      </html>
    `
  }
];
