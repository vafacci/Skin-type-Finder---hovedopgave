import Button from '../components/Button'
import heroImage from '../assets/hero-landing.webp'
import './LandingPage.css'

const STEPS = [
  { index: '01', label: 'Take Quiz' },
  { index: '02', label: 'Upload Photo' },
  { index: '03', label: 'Get Results' },
  { index: '04', label: 'Shop Routine' },
]

export default function LandingPage({ onNext }) {
  return (
    <div className="landing">
      <div className="landing__hero">
        <img
          src={heroImage}
          alt="Woman relaxing with skincare magazines"
          className="landing__hero-image"
        />
      </div>

      <div className="landing__content">
        <header className="landing__header">
          <h1 className="landing__title">
            Find your skin <span className="landing__title-accent">type</span>
          </h1>
          <p className="landing__subtitle">Understanding your skin</p>
        </header>

        <ol className="landing__steps" aria-label="How it works">
          {STEPS.map((step) => (
            <li key={step.label} className="landing__step">
              <span className="landing__step-index">{step.index}</span>
              <span className="landing__step-label">{step.label}</span>
            </li>
          ))}
        </ol>

        <Button onClick={onNext} className="landing__cta">
          Start analysis
        </Button>
      </div>
    </div>
  )
}
