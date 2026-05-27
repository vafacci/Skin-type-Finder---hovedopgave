import PageContainer from '../components/PageContainer'
import Button from '../components/Button'
import defaultPhoto from '../assets/result-hero.webp'
import { SKIN_RESULT } from '../data/skinResult'
import './ResultPage.css'

export default function ResultPage({ photoUrl, onNext }) {
  const displayPhoto = photoUrl || defaultPhoto

  return (
    <PageContainer className="result-page">
      <div className="result-page__photo-wrap">
        <img
          src={displayPhoto}
          alt="Your profile"
          className="result-page__photo"
        />
      </div>

      <header className="result-page__header">
        <h1 className="result-page__title">Your skin type</h1>
        <p className="result-page__type">{SKIN_RESULT.type}</p>
      </header>

      <div className="result-page__description">
        {SKIN_RESULT.description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <hr className="result-page__divider" />

      <section className="result-page__characteristics">
        <h2 className="result-page__characteristics-title">
          <span className="result-page__characteristics-accent">Key</span>{' '}
          characteristics
        </h2>

        <ol className="result-page__list">
          {SKIN_RESULT.characteristics.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <Button onClick={onNext} className="result-page__cta">
        Recommended products
      </Button>
    </PageContainer>
  )
}
