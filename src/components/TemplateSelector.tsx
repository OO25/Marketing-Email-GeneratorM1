import { templates, EmailTemplate } from '../templates/emailTemplates';

interface TemplateSelectorProps {
  selectedTemplate: EmailTemplate | null;
  onTemplateChange: (template: EmailTemplate) => void;
}

export default function TemplateSelector({ selectedTemplate, onTemplateChange }: TemplateSelectorProps) {
  return (
    <div className="space-y-3">
      {templates.map((template) => (
        <div
          key={template.id}
          onClick={() => onTemplateChange(template)}
          className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
            selectedTemplate?.id === template.id
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-blue-300'
          }`}
        >
          <div className="flex items-start">
            <input
              type="radio"
              checked={selectedTemplate?.id === template.id}
              onChange={() => onTemplateChange(template)}
              className="mt-1 mr-3"
            />
            <div>
              <h3 className="font-semibold text-gray-800">{template.name}</h3>
              <p className="text-sm text-gray-600">{template.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
