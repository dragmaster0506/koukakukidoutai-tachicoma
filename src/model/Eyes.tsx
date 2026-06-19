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

export default function Eyes({ matRefs }: EyesProps) {
  const [e1, e2, e3, e4] = matRefs
  return (
    <group>
      <Eye ref={e1} position={[0, 0.05, -0.50]} rotation={[0.2, 0, 0]} />
      <Eye ref={e2} position={[-0.25, 0.0, -0.42]} rotation={[0.1, 0.35, 0]} />
      <Eye ref={e3} position={[0.25, 0.0, -0.42]} rotation={[0.1, -0.35, 0]} />
      {/* Abdomen underside eye - positioned at belly bottom relative to head group */}
      <Eye ref={e4} position={[0, -0.95, 1.2]} rotation={[Math.PI * 0.5, 0, 0]} />
    </group>
  )
}
