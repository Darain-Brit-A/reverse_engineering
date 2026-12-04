import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { MathUtils } from 'three';
import { MinusIcon, PlusIcon, RotateIcon } from '../Icons/Icons';
import BuildPart from './models/BuildPart';
import { PART_MODELS } from './models/partModels';
import styles from './PcBuilder.module.css';

const ZOOM_MIN = 0.6;
const ZOOM_MAX = 2.4;
const ZOOM_STEP = 0.3;
const ROTATE_STEP = Math.PI / 4;
const SMOOTHING = 6;

// Average of where each part is heading, so the view can keep the build centred.
function buildCentre(parts, explode) {
  if (parts.length === 0) return [0, 0, 0];
  return [0, 1, 2].map(
    (axis) =>
      parts.reduce((sum, { slot }) => sum + slot.position[axis] + slot.explode[axis] * explode, 0) /
      parts.length,
  );
}

// Eases the camera zoom, the build's turn, and its centring towards their targets.
function ViewRig({ zoom, turn, centre, children }) {
  const turnRef = useRef(null);
  const centreRef = useRef(null);

  useFrame(({ camera }, delta) => {
    camera.zoom = MathUtils.damp(camera.zoom, zoom, SMOOTHING, delta);
    camera.updateProjectionMatrix();
    turnRef.current.rotation.y = MathUtils.damp(turnRef.current.rotation.y, turn, SMOOTHING, delta);
    centreRef.current.position.x = MathUtils.damp(centreRef.current.position.x, -centre[0], SMOOTHING, delta);
    centreRef.current.position.y = MathUtils.damp(centreRef.current.position.y, -centre[1], SMOOTHING, delta);
    centreRef.current.position.z = MathUtils.damp(centreRef.current.position.z, -centre[2], SMOOTHING, delta);
  });

  return (
    <group ref={turnRef}>
      <group ref={centreRef}>{children}</group>
    </group>
  );
}

/**
 * Grey 3D window. `parts` is a list of { slot, product } for every chosen part.
 * `explode` (0–1) comes from the "Open up" slider.
 */
export default function BuildViewer({ parts, explode }) {
  const [zoom, setZoom] = useState(1);
  const [turn, setTurn] = useState(0);
  const modelled = parts.filter(({ slot }) => PART_MODELS[slot.id]);

  return (
    <div className={styles.viewer}>
      <Canvas camera={{ position: [3.2, 2.6, 3.2], fov: 35 }} dpr={[1, 2]}>
        <hemisphereLight args={['#ffffff', '#b0b0b8', 1.1]} />
        <directionalLight position={[4, 6, 3]} intensity={1.6} />
        <directionalLight position={[-4, 2, -3]} intensity={0.5} />

        <ViewRig zoom={zoom} turn={turn} centre={buildCentre(modelled, explode)}>
          {modelled.map(({ slot, product }) => {
            const Model = PART_MODELS[slot.id];
            return (
              <BuildPart key={product.id} position={slot.position} explode={slot.explode} amount={explode}>
                <Model product={product} />
              </BuildPart>
            );
          })}
        </ViewRig>

        <ContactShadows position={[0, -0.25, 0]} opacity={0.35} scale={6} blur={2.4} far={3} />
        <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={0.2} maxPolarAngle={Math.PI / 2.1} />
      </Canvas>

      {modelled.length === 0 && <p className={styles.viewerHint}>Choose a part to see it here</p>}

      <div className={styles.viewerControls}>
        <button
          type="button"
          className={styles.viewerButton}
          aria-label="Zoom in"
          onClick={() => setZoom((value) => Math.min(ZOOM_MAX, value + ZOOM_STEP))}
        >
          <PlusIcon />
        </button>
        <button
          type="button"
          className={styles.viewerButton}
          aria-label="Zoom out"
          onClick={() => setZoom((value) => Math.max(ZOOM_MIN, value - ZOOM_STEP))}
        >
          <MinusIcon />
        </button>
        <button
          type="button"
          className={styles.viewerButton}
          aria-label="Rotate"
          onClick={() => setTurn((value) => value + ROTATE_STEP)}
        >
          <RotateIcon />
        </button>
      </div>
    </div>
  );
}
