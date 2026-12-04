import StarRating from './StarRating';
import styles from './Product.module.css';

/** "Customer reviews": the overall rating, then a few short reviews as cards. */
export default function ProductReviews({ product }) {
  return (
    <section id="reviews" className={styles.section} aria-labelledby="reviews-title">
      <h2 id="reviews-title" className={styles.sectionTitle}>
        Customer reviews
      </h2>
      <div className={styles.reviewSummary}>
        <span className={styles.reviewAverage}>{product.rating}</span>
        <div>
          <StarRating rating={product.rating} />
          <p className={styles.reviewBasedOn}>Based on {product.reviews} customer reviews</p>
        </div>
      </div>
      <ul className={styles.reviewList}>
        {product.feedback.map((review) => (
          <li key={review.name} className={styles.reviewCard}>
            <div className={styles.reviewHead}>
              <span className={styles.reviewAvatar} aria-hidden="true">
                {review.name[0]}
              </span>
              <div>
                <p className={styles.reviewName}>{review.name}</p>
                <p className={styles.reviewDate}>{review.date}</p>
              </div>
            </div>
            <StarRating rating={review.rating} size={14} />
            <p className={styles.reviewText}>{review.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
