import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductGallery from '../../components/Product/ProductGallery';
import ProductInfo from '../../components/Product/ProductInfo';
import ProductReviews from '../../components/Product/ProductReviews';
import ProductSpecs from '../../components/Product/ProductSpecs';
import { findProduct } from '../../data/products';
import styles from '../../components/Product/Product.module.css';

/** /product/:id — the big photo or 3D view on the left, details on the right, then specs and reviews. */
export default function ProductPage() {
  const { id } = useParams();
  const product = findProduct(id);
  const [color, setColor] = useState(product?.colors[0]);

  // Opening another product starts at the top, with its first colour.
  useEffect(() => {
    setColor(product?.colors[0]);
    window.scrollTo(0, 0);
  }, [product]);

  if (!product) {
    return (
      <section className={styles.page}>
        <h1 className={styles.name}>Product not found</h1>
        <Link to="/new-in" className={styles.backLink}>
          Back to the catalogue
        </Link>
      </section>
    );
  }

  const chosenColor = product.colors.find((option) => option.name === color?.name) ?? product.colors[0];

  return (
    <article className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link to="/new-in">Catalogue</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/new-in?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className={styles.top}>
        <ProductGallery product={product} color={chosenColor} />
        <ProductInfo product={product} color={chosenColor} onColorChange={setColor} />
      </div>

      <div className={styles.bottom}>
        <ProductSpecs specs={product.specs} />
        <ProductReviews product={product} />
      </div>
    </article>
  );
}
