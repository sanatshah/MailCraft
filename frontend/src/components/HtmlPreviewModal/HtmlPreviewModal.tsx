import { useCallback, useState } from 'react'
import './HtmlPreviewModal.css'

interface HtmlPreviewModalProps {
  html: string
  onClose: () => void
  title?: string
}

type PreviewTab = 'preview' | 'code'

export function HtmlPreviewModal({ html, onClose, title = 'Email Preview' }: HtmlPreviewModalProps) {
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState<PreviewTab>('preview')

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(html)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback
      const textarea = document.createElement('textarea')
      textarea.value = html
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [html])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        role="dialog"
        aria-label={title}
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{title}</h2>
          <div className="modal-actions">
            <button className="btn-copy" onClick={handleCopy}>
              {copied ? 'Copied!' : 'Copy HTML'}
            </button>
            <button className="modal-close" onClick={onClose}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
        <div className="modal-tabs" role="tablist" aria-label="Email preview views">
          <button
            className={activeTab === 'preview' ? 'active' : ''}
            role="tab"
            aria-selected={activeTab === 'preview'}
            onClick={() => setActiveTab('preview')}
          >
            Preview
          </button>
          <button
            className={activeTab === 'code' ? 'active' : ''}
            role="tab"
            aria-selected={activeTab === 'code'}
            onClick={() => setActiveTab('code')}
          >
            HTML
          </button>
        </div>
        <div className="modal-body">
          {activeTab === 'preview' ? (
            <div className="preview-view" role="tabpanel" aria-label="Rendered email preview">
              <iframe
                className="preview-frame"
                title="Rendered email preview"
                srcDoc={html}
                sandbox=""
              />
            </div>
          ) : (
            <pre className="code-view" role="tabpanel" aria-label="HTML source">
              <code>{html}</code>
            </pre>
          )}
        </div>
      </div>
    </div>
  )
}
