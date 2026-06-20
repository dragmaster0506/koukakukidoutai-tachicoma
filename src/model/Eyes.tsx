import { RefObject } from 'react'
import * as THREE from 'three'
import Eye from './Eye'

interface EyesProps {
  matRefs: [
    RefObject<THREE.MeshStandardMaterial | null>,
    RefObject<THREE.MeshStandardMaterial | null>,
    RefObject<THREE.MeshStandardMaterial | null>,
    RefObject<THREE.MeshStandardMaterial | null>,
  ]
}

/**
 * Tachikoma eye layout:
 * - 3 eyes on the head: horizontal row, equally spaced, on front face
 * - 1 eye on abdomen underside
 *
 * Eyes are large spherical sensor pods that protrude from the face.
 * Each eye has 3 pinholes (like a bowling ball) for triangulation.
 */
export default function Eyes({ matRefs }: EyesProps) {
  const [e1, e2, e3, e4] = matRefs

  // All 3 head eyes face directly forward (-Z in head-local space)
  // y=0.10 places them slightly above center, in the eye-row area
  // z=-0.47 puts them at the front face surface of the head dome
  const eyeY = 0.10
  const eyeZ = -0.46
  const eyeSpacing = 0.30  // distance between eye centers

  return (
    <group>
      {/* Left eye */}
      <Eye ref={e1} position={[-eyeSpacing, eyeY, eyeZ]} rotation={[0, 0.15, 0]} />

      {/* Center eye */}
      <Eye ref={e2} position={[0, eyeY, eyeZ]} rotation={[0, 0, 0]} />

      {/* Right eye */}
      <Eye ref={e3} position={[eyeSpacing, eyeY, eyeZ]} rotation={[0, -0.15, 0]} />

      {/* Abdomen underside eye - attached to body underside, not head group.
          Positioned in head-group-local coords to place it at body bottom. */}
      <Eye ref={e4} position={[0, -0.95, 1.15]} rotation={[Math.PI * 0.5, 0, 0]} />
    </group>
  )
}
