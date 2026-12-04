import Box from './Box';
import Fan from './Fan';

// Inside edges of the case: x from the back panel to the front, y from the tray to the glass, z from top to bottom.
const X = [-2.6, 6.2];
const Y = [-0.3, 4.3];
const Z = [-2.8, 6.5];
const WALL = 0.1;
const GLASS = '#cfd8ff';

const WIDTH = X[1] - X[0];
const HEIGHT = Y[1] - Y[0];
const DEPTH = Z[1] - Z[0];
const MID = [(X[0] + X[1]) / 2, (Y[0] + Y[1]) / 2, (Z[0] + Z[1]) / 2];

// Where the front intake fans go, by how many the case comes with.
const FRONT_FAN_ROWS = { 1: [1.2], 2: [-0.2, 2.4], 3: [-1.4, 1, 3.4] };

/**
 * PC case lying on its back so the build can be seen through the glass from above: the motherboard
 * tray underneath, back, top and bottom walls in the case's colour, a glass side panel with a thin
 * frame, a front panel that is mesh, solid or glass, and the intake fans behind it (RGB on some).
 */
export default function CaseModel({ product }) {
  const { body, front, fans, rearFan, glow } = product.look;
  const frontX = X[1] - WALL / 2;

  return (
    <group>
      {/* Tray, back wall, top and bottom walls */}
      <Box size={[WIDTH, WALL, DEPTH]} position={[MID[0], Y[0] + WALL / 2, MID[2]]} color={body} metalness={0.3} roughness={0.5} />
      <Box size={[WALL, HEIGHT, DEPTH]} position={[X[0] + WALL / 2, MID[1], MID[2]]} color={body} metalness={0.3} roughness={0.5} />
      <Box size={[WIDTH, HEIGHT, WALL]} position={[MID[0], MID[1], Z[0] + WALL / 2]} color={body} metalness={0.3} roughness={0.5} />
      <Box size={[WIDTH, HEIGHT, WALL]} position={[MID[0], MID[1], Z[1] - WALL / 2]} color={body} metalness={0.3} roughness={0.5} />

      {/* Front panel */}
      {front === 'glass' ? (
        <Box size={[0.04, HEIGHT, DEPTH]} position={[frontX, MID[1], MID[2]]} color={GLASS} opacity={0.18} roughness={0.1} />
      ) : (
        <Box
          size={[WALL, HEIGHT, DEPTH]}
          position={[frontX, MID[1], MID[2]]}
          color={front === 'mesh' ? '#2a2a2e' : body}
          metalness={front === 'mesh' ? 0.2 : 0.3}
          roughness={front === 'mesh' ? 0.95 : 0.5}
        />
      )}

      {/* Glass side panel with a thin frame */}
      <Box size={[WIDTH, 0.04, DEPTH]} position={[MID[0], Y[1], MID[2]]} color={GLASS} opacity={0.15} roughness={0.1} />
      <Box size={[WIDTH, 0.08, 0.12]} position={[MID[0], Y[1], Z[0] + 0.06]} color={body} />
      <Box size={[WIDTH, 0.08, 0.12]} position={[MID[0], Y[1], Z[1] - 0.06]} color={body} />
      <Box size={[0.12, 0.08, DEPTH]} position={[X[0] + 0.06, Y[1], MID[2]]} color={body} />
      <Box size={[0.12, 0.08, DEPTH]} position={[X[1] - 0.06, Y[1], MID[2]]} color={body} />

      {/* Intake fans behind the front panel, and an exhaust fan at the back if the case has one */}
      {FRONT_FAN_ROWS[fans].map((z) => (
        <Fan key={z} size={2.3} position={[X[1] - 0.3, 2, z]} rotation={[0, 0, Math.PI / 2]} glow={glow} />
      ))}
      {rearFan && <Fan size={2} position={[X[0] + 0.25, 2.4, -0.6]} rotation={[0, 0, -Math.PI / 2]} glow={glow} />}
    </group>
  );
}
