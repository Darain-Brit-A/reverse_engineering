import { lazy, Suspense, useEffect, useState } from 'react';
import { CloseIcon } from '../Icons/Icons';
import styles from './Product.module.css';

// Loaded only when someone opens the 3D view, so the 3D library isn't downloaded otherwise.
const ProductViewer3D = lazy(() => import('./ProductViewer3D'));

/**
 * Big rounded box on the left of the product page, with a "Photo" / "3D" switch.
 * - Photo: hovering shows a large "ZOOM" bubble cursor; clicking opens the photo full screen,
 *   and clicking again (or Escape) closes it.
 * - 3D: a simple model in the chosen colour that turns by itself and can be dragged round.
 *   "Open up" spreads its parts apart to show the components inside.
 */
export default function ProductGallery({ product, color }) {
  const [view, setView] = useState('photo');
  const [zoomed, setZoomed] = useState(false);
  const [exploded, setExploded] = useState(false);

  // Escape closes the full-screen photo.
  useEffect(() => {
    if (!zoomed) return undefined;
    const handleKeyDown = (e) => e.key === 'Escape' && setZoomed(false);
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [zoomed]);

  return (
    <div className={styles.gallery}>
      <div className={styles.media}>
        {view === 'photo' ? (
          <button
            type="button"
            className={styles.photoButton}
            data-cursor="view"
            data-cursor-label="ZOOM"
            data-cursor-size="large"
            aria-label={`Zoom in on ${product.name}`}
            onClick={() => setZoomed(true)}
          >
            <img src={product.image} alt={product.name} className={styles.photo} />
          </button>
        ) : (
          <div className={styles.viewer3d}>
            <Suspense fallback={<p className={styles.viewerLoading}>Loading 3D view…</p>}>
              <ProductViewer3D model={product.model} color={color.hex} exploded={exploded} />
            </Suspense>
            <p className={styles.viewerHint}>Drag to turn · simple model, not to scale</p>
            <button
              type="button"
              className={styles.openUpButton}
              aria-pressed={exploded}
              onClick={() => setExploded((value) => !value)}
            >
              {exploded ? 'Close up' : 'Open up'}
            </button>
          </div>
        )}
      </div>

      <div className={styles.viewSwitch} role="group" aria-label="Product view">
        <button type="button" aria-pressed={view === 'photo'} onClick={() => setView('photo')}>
          Photo
        </button>
        <button type="button" aria-pressed={view === '3d'} onClick={() => setView('3d')}>
          3D
        </button>
      </div>

      {zoomed && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} photo`}
          onClick={() => setZoomed(false)}
        >
          <img src={product.image} alt={product.name} className={styles.lightboxImage} />
          <button type="button" className={styles.lightboxClose} aria-label="Close" autoFocus>
            <CloseIcon />
          </button>
        </div>
      )}
    </div>
  );
}
