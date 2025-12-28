# Marketing Email Generator

A modern React application that generates beautiful marketing emails from customizable templates. Upload images, add text, and choose from multiple professional email templates.

## Features

- 🎨 **Multiple Templates**: Choose from Product Launch, Newsletter, and Promotional Offer templates
- 📸 **Image Upload**: Upload multiple images with drag-and-drop support
- ✏️ **Custom Content**: Add titles, descriptions, CTA buttons, and company information
- 👁️ **Live Preview**: See your email update in real-time as you make changes
- 💾 **Export Options**: Copy HTML to clipboard or download as an HTML file

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- JavaScript (ES6+)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ImageUpload.jsx      # Image upload component
│   ├── TextInput.jsx         # Text input component
│   ├── TemplateSelector.jsx # Template selection component
│   └── EmailPreview.jsx      # Email preview and export component
├── templates/
│   └── emailTemplates.js     # Email template definitions
├── utils/
│   └── emailGenerator.js     # Email generation logic
├── App.jsx                   # Main application component
└── index.css                 # Global styles
```

## Usage

1. **Select a Template**: Choose from Product Launch, Newsletter, or Promotional Offer
2. **Upload Images**: Click or drag images to upload
3. **Add Content**: Fill in the form fields (title, description, CTA, company name, etc.)
4. **Preview**: See your email update in real-time on the right
5. **Export**: Copy the HTML or download it as a file

## Templates

### Product Launch
Perfect for announcing new products with multiple images in a grid layout.

### Newsletter
Ideal for sharing updates and news with a featured image and text content.

### Promotional Offer
Great for promoting special deals and discounts with eye-catching design.

## License

MIT
