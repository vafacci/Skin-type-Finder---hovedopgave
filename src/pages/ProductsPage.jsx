import { useState } from 'react'
import PageContainer from '../components/PageContainer'
import SectionHeader from '../components/SectionHeader'
import ProductCard from '../components/ProductCard'
import Button from '../components/Button'
import {
  RECOMMENDED_PRODUCTS,
  ROUTINE_PRODUCTS,
  ROUTINE_TOTAL,
} from '../data/products'
import './ProductsPage.css'

export default function ProductsPage() {
  const [showThanks, setShowThanks] = useState(false)

  return (
    <PageContainer className="products-page">
      <section className="products-page__section">
        <SectionHeader>Recommended for you</SectionHeader>
        <div className="products-page__recommended">
          {RECOMMENDED_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              variant="horizontal"
              image={product.image}
              title={product.title}
              subtitle={product.subtitle}
              brand={product.brand}
              category={product.category}
              price={product.price}
              discount={product.discount}
            />
          ))}
        </div>
      </section>

      <section className="products-page__section">
        <SectionHeader>Complete your routine</SectionHeader>
        <div className="products-page__routine">
          {ROUTINE_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              variant="vertical"
              image={product.image}
              title={product.title}
              subtitle={product.subtitle}
            />
          ))}
        </div>
      </section>

      <Button
        onClick={() => setShowThanks(true)}
        className="products-page__cta"
      >
        Shop routine — {ROUTINE_TOTAL}
      </Button>

      {showThanks && (
        <div
          className="products-page__overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shop-thanks-title"
          onClick={() => setShowThanks(false)}
        >
          <div
            className="products-page__modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="shop-thanks-title" className="products-page__modal-title">
              Thank you
            </h2>
            <p className="products-page__modal-text">
              Your personalised routine is ready. In the full Dubbu experience,
              you would continue to checkout here.
            </p>
            <Button
              variant="outline"
              className="products-page__modal-btn"
              onClick={() => setShowThanks(false)}
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </PageContainer>
  )
}
