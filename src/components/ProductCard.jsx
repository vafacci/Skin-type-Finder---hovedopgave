export default function ProductCard({
  image,
  title,
  subtitle,
  brand,
  category,
  price,
  discount,
  variant = 'horizontal',
}) {
  return (
    <article className={`product-card product-card--${variant}`}>
      <div className="product-card__image-wrap">
        {image ? (
          <img src={image} alt="" className="product-card__image" />
        ) : (
          <div className="product-card__image product-card__image--placeholder" />
        )}
      </div>
      <div className="product-card__content">
        <h3 className="product-card__title">
          {title}
          {subtitle && variant === 'horizontal' && (
            <>
              <br />
              <span className="product-card__subtitle-inline">{subtitle}</span>
            </>
          )}
        </h3>
        {subtitle && variant === 'vertical' && (
          <p className="product-card__subtitle">{subtitle}</p>
        )}
        {brand && (
          <p className="product-card__brand">
            <em>{brand}</em>{' '}
            {category && (
              <span className="product-card__category">{category}</span>
            )}
          </p>
        )}
        {price && <p className="product-card__price">{price}</p>}
        {discount && <p className="product-card__discount">{discount}</p>}
      </div>
    </article>
  )
}
