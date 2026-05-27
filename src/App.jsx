import { useState } from 'react'
import LandingPage from './pages/LandingPage'
import QuizPage from './pages/QuizPage'
import UploadPage from './pages/UploadPage'
import ResultPage from './pages/ResultPage'
import ProductsPage from './pages/ProductsPage'

export const SCREENS = {
  LANDING: 'landing',
  QUIZ: 'quiz',
  UPLOAD: 'upload',
  RESULT: 'result',
  PRODUCTS: 'products',
}

function App() {
  const [screen, setScreen] = useState(SCREENS.LANDING)
  const [uploadedPhoto, setUploadedPhoto] = useState(null)

  const goTo = (nextScreen) => setScreen(nextScreen)

  const renderScreen = () => {
    switch (screen) {
      case SCREENS.LANDING:
        return <LandingPage onNext={() => goTo(SCREENS.QUIZ)} />
      case SCREENS.QUIZ:
        return <QuizPage onNext={() => goTo(SCREENS.UPLOAD)} />
      case SCREENS.UPLOAD:
        return (
          <UploadPage
            onNext={(photoUrl) => {
              setUploadedPhoto(photoUrl)
              goTo(SCREENS.RESULT)
            }}
          />
        )
      case SCREENS.RESULT:
        return (
          <ResultPage
            photoUrl={uploadedPhoto}
            onNext={() => goTo(SCREENS.PRODUCTS)}
          />
        )
      case SCREENS.PRODUCTS:
        return <ProductsPage />
      default:
        return <LandingPage onNext={() => goTo(SCREENS.QUIZ)} />
    }
  }

  return (
    <div className="app-shell">
      <div className="mobile-frame">{renderScreen()}</div>
    </div>
  )
}

export default App
