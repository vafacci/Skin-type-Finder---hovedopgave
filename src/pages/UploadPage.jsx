import { useEffect, useRef, useState } from 'react'
import PageContainer from '../components/PageContainer'
import Button from '../components/Button'
import './UploadPage.css'

function UploadIcon() {
  return (
    <svg
      className="upload-page__btn-icon"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 16V4M12 4L8 8M12 4L16 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <path
        d="M4 16V18C4 19.1 4.9 20 6 20H18C19.1 20 20 19.1 20 18V16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  )
}

function PlaceholderIcon() {
  return (
    <svg
      className="upload-page__placeholder-icon"
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M3 16L8 11L12 14L16 10L21 15"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="square"
      />
      <circle cx="8" cy="9" r="1.2" fill="currentColor" />
    </svg>
  )
}

export default function UploadPage({ onNext }) {
  const fileInputRef = useRef(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [status, setStatus] = useState('idle') // idle | preview | analyzing | success

  const isAnalyzing = status === 'analyzing'
  const isSuccess = status === 'success'
  const hasPreview = Boolean(previewUrl)

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (previewUrl) URL.revokeObjectURL(previewUrl)

    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    setStatus('preview')
  }

  const openFilePicker = () => {
    fileInputRef.current?.click()
  }

  const startAnalysis = () => {
    if (!previewUrl || isAnalyzing || isSuccess) return

    setStatus('analyzing')

    window.setTimeout(() => {
      setStatus('success')

      window.setTimeout(() => {
        onNext(previewUrl)
      }, 1400)
    }, 3000)
  }

  const handleMainAction = () => {
    if (!hasPreview) {
      openFilePicker()
      return
    }
    startAnalysis()
  }

  return (
    <PageContainer className="upload-page">
      <header className="upload-page__header">
        <h1 className="upload-page__title">
          Upload <span className="upload-page__title-accent">your</span> photo
        </h1>
        <p className="upload-page__subtitle">
          Upload a clear photo of your face to help personalize your skin
          analysis.
        </p>
      </header>

      <div className="upload-page__main">
        <button
          type="button"
          className={`upload-page__dropzone ${hasPreview ? 'upload-page__dropzone--filled' : ''} ${isAnalyzing ? 'upload-page__dropzone--analyzing' : ''} ${isSuccess ? 'upload-page__dropzone--success' : ''}`.trim()}
          onClick={!isAnalyzing && !isSuccess ? openFilePicker : undefined}
          disabled={isAnalyzing || isSuccess}
          aria-label="Choose photo"
        >
          {hasPreview ? (
            <img
              src={previewUrl}
              alt="Your uploaded photo"
              className="upload-page__preview"
            />
          ) : (
            <PlaceholderIcon />
          )}

          {isAnalyzing && (
            <div className="upload-page__scan" aria-hidden="true">
              <div className="upload-page__scan-line" />
            </div>
          )}

          {isSuccess && (
            <div className="upload-page__success-badge" aria-hidden="true">
              <span className="upload-page__check">✓</span>
            </div>
          )}
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="user"
          className="upload-page__input"
          onChange={handleFileChange}
        />

        {isAnalyzing && (
          <div className="upload-page__status" role="status" aria-live="polite">
            <p className="upload-page__status-text">Analysing your skin…</p>
            <div className="upload-page__progress">
              <div className="upload-page__progress-bar" />
            </div>
          </div>
        )}

        {isSuccess && (
          <p className="upload-page__status upload-page__status--success" role="status">
            Analysis complete
          </p>
        )}
      </div>

      <footer className="upload-page__footer">
        <Button
          variant="outline"
          className="upload-page__btn"
          onClick={handleMainAction}
          disabled={isAnalyzing || isSuccess}
        >
          <UploadIcon />
          {hasPreview ? 'Analyse photo' : 'Upload photo'}
        </Button>

        <p className="upload-page__privacy">
          Your photo is processed securely and never stored *
        </p>
      </footer>
    </PageContainer>
  )
}
