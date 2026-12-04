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
// The build is scaled down until its bounding sphere has this radius (a lone CPU stays at full size).
const FIT_RADIUS = 1.4;

/**
 * The box around every part where it is heading (its slot position plus the "Open up" offset),
 * so the view can keep the whole build centred and in frame.
 * Returns the box's centre, the scale that fits it in the window, and where the floor shadow goes.
 */
function buildFrame(parts, explode) {
  if (parts.length === 0) return { centre: [0, 0, 0], scale: 1, floor: -0.25 };
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  parts.forEach(({ slot, product }) => {
    const [low, high] = product.bounds ?? slot.bounds;
    for (let axis = 0; axis < 3; axis += 1) {
      const at = slot.position[axis] + slot.explode[axis] * explode;
      min[axis] = Math.min(min[axis], at + low[axis]);
      max[axis] = Math.max(max[axis], at + high[axis]);
    }
  });
  const centre = min.map((value, axis) => (value + max[axis]) / 2);
  const radius = Math.hypot(...max.map((value, axis) => (value - min[axis]) / 2));
  const scale = Math.min(1, FIT_RADIUS / radius);
  return { centre, scale, floor: (min[1] - centre[1]) * scale - 0.02 };
}

// Eases the camera zoom, the build's turn, its scale, and its centring towards their targets.
function ViewRig({ zoom, turn, frame, children }) {
  const turnRef = useRef(null);
  const scaleRef = useRef(null);
  const centreRef = useRef(null);

  useFrame(({ camera }, delta) => {
    camera.zoom = MathUtils.damp(camera.zoom, zoom, SMOOTHING, delta);
    camera.updateProjectionMatrix();
    turnRef.current.rotation.y = MathUtils.damp(turnRef.current.rotation.y, turn, SMOOTHING, delta);
    scaleRef.current.scale.setScalar(MathUtils.damp(scaleRef.current.scale.x, frame.scale, SMOOTHING, delta));
    ['x', 'y', 'z'].forEach((key, axis) => {
      centreRef.current.position[key] = MathUtils.damp(
        centreRef.current.position[key],
        -frame.centre[axis],
        SMOOTHING,
        delta,
      );
    });
  });

  return (
    <group ref={turnRef}>
      <group ref={scaleRef}>
        <group ref={centreRef}>{children}</group>
      </group>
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
  const frame = buildFrame(modelled, explode);

  return (
    <div className={styles.viewer}>
      <Canvas camera={{ position: [2.8, 3.4, 2.8], fov: 35 }} dpr={[1, 2]}>
        <hemisphereLight args={['#ffffff', '#b0b0b8', 1.1]} />
        <directionalLight position={[4, 6, 3]} intensity={1.6} />
        <directionalLight position={[-4, 2, -3]} intensity={0.5} />

        <ViewRig zoom={zoom} turn={turn} frame={frame}>
          {modelled.map(({ slot, product }) => {
            const Model = PART_MODELS[slot.id];
            return (
              <BuildPart key={product.id} position={slot.position} explode={slot.explode} amount={explode}>
                <Model product={product} />
              </BuildPart>
            );
          })}
        </ViewRig>

        <ContactShadows position={[0, frame.floor, 0]} opacity={0.35} scale={6} blur={2.4} far={3} />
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
