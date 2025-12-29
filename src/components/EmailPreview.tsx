/* type of object, name of interface. HTML content is TS error check */
interface EmailPreviewProps {
  htmlContent: string;
}

/* Writes HtmlContent to clipboard using navigator.copytoClipboard*/
export default function EmailPreview({ htmlContent }: EmailPreviewProps) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(htmlContent);
    alert('Email HTML copied to clipboard!');
  };

  /* same thing lowkey but downloads it */
  /* blob makes like, a dummy url.
  then const a is set to the url, and a.click downloads the link
  then its deleted. */
  const downloadHTML = () => {
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'marketing-email.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Email Preview</h2>
        <div className="flex gap-2">
          <button
            onClick={copyToClipboard}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Copy HTML
          </button>
          <button
            onClick={downloadHTML}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            Download HTML
          </button>
        </div>
      </div>
      
      <div className="border-2 border-gray-300 rounded-lg p-4 bg-white overflow-auto max-h-[600px]">
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
      </div>
    </div>
  );
}
