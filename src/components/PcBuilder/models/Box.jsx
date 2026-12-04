/**
 * A plain box, the building block of the part models. `glow` makes it light up (RGB strips),
 * and `opacity` makes it see-through (glass panels).
 */
export default function Box({ size, color, metalness = 0.1, roughness = 0.6, glow, opacity, ...props }) {
  const seeThrough = opacity !== undefined;
  return (
    <mesh {...props}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        emissive={glow ?? '#000000'}
        emissiveIntensity={glow ? 0.9 : 0}
        transparent={seeThrough}
        opacity={seeThrough ? opacity : 1}
        depthWrite={!seeThrough}
      />
    </mesh>
  );
}
