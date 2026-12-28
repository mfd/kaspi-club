import React from 'react';
import './kit-components.css';

export interface KaspiProductCardProps {
  name: string;
  unit: string;
  price: number;
  oldPrice?: number | null;
  discount?: string | null;
  rating?: string;
  photo?: string;
  count?: number;
  onIncrement?: () => void;
  onDecrement?: () => void;
}

export const KaspiProductCard: React.FC<KaspiProductCardProps> = ({
  name,
  unit,
  price,
  oldPrice,
  discount,
  rating,
  photo,
  count = 0,
  onIncrement,
  onDecrement,
}) => (
  <article className="kui-product-card">
    <div className="kui-product-card__media">
      {discount && <span className="kui-product-card__discount">{discount}</span>}
      {photo ? (
        <img src={photo} alt={name} className="kui-product-card__img" />
      ) : (
        <div className="kui-product-card__placeholder" />
      )}
    </div>
    <div className="kui-product-card__prices">
      <strong className="kui-product-card__price">${price.toFixed(2)}</strong>
      {oldPrice && <span className="kui-product-card__old">${oldPrice.toFixed(2)}</span>}
    </div>
    <div className="kui-product-card__name">{name}</div>
    <div className="kui-product-card__meta">
      <span>{unit}</span>
      {rating && <span>★ {rating}</span>}
    </div>
    <div className="kui-product-card__actions">
      {count > 0 ? (
        <div className="kui-stepper">
          <button type="button" onClick={onDecrement} aria-label="Уменьшить">−</button>
          <span>{count}</span>
          <button type="button" onClick={onIncrement} aria-label="Увеличить">+</button>
        </div>
      ) : (
        <button type="button" className="kui-add-btn" onClick={onIncrement}>
          В корзину
        </button>
      )}
    </div>
  </article>
);
