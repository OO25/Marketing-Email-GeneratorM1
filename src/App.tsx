import { useState, useEffect } from 'react'
import ImageUpload from './components/ImageUpload'
import TextInput from './components/TextInput'
import TemplateSelector from './components/TemplateSelector'
import EmailPreview from './components/EmailPreview'
import { generateEmail } from './utils/emailGenerator'
import { EmailTemplate } from './templates/emailTemplates'

interface FormData {
  title: string;
  description: string;
  ctaText: string;
  companyName: string;
  discount: string;
}

interface ImageData {
  file: File;
  url: string;
  name: string;
}

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null)
  const [images, setImages] = useState<ImageData[]>([])
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    ctaText: '',
    companyName: '',
    discount: ''
  })
  const [generatedEmail, setGeneratedEmail] = useState('')

  useEffect(() => {
    const emailHTML = generateEmail(selectedTemplate, {
      ...formData,
      images
    })
    setGeneratedEmail(emailHTML)
  }, [selectedTemplate, images, formData])

  const updateFormField = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Marketing Email Generator</h1>
          <p className="text-gray-600">Create beautiful marketing emails with custom templates</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Input Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. Choose Template</h2>
              <TemplateSelector
                selectedTemplate={selectedTemplate}
                onTemplateChange={setSelectedTemplate}
              />
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. Upload Images</h2>
              <ImageUpload onImagesChange={setImages} />
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. Add Content</h2>
              <div className="space-y-4">
                <TextInput
                  label="Title"
                  value={formData.title}
                  onChange={(value) => updateFormField('title', value)}
                  placeholder="Enter email title"
                />
                <TextInput
                  label="Description"
                  value={formData.description}
                  onChange={(value) => updateFormField('description', value)}
                  placeholder="Enter email description"
                  multiline
                />
                <TextInput
                  label="CTA Button Text"
                  value={formData.ctaText}
                  onChange={(value) => updateFormField('ctaText', value)}
                  placeholder="e.g., Shop Now, Learn More"
                />
                <TextInput
                  label="Company Name"
                  value={formData.companyName}
                  onChange={(value) => updateFormField('companyName', value)}
                  placeholder="Your company name"
                />
                <TextInput
                  label="Discount/Promo (optional)"
                  value={formData.discount}
                  onChange={(value) => updateFormField('discount', value)}
                  placeholder="e.g., 50% OFF"
                />
              </div>
            </div>
          </div>

          {/* Right Column - Preview Section */}
          <div className="lg:sticky lg:top-8 h-fit">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <EmailPreview htmlContent={generatedEmail} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
