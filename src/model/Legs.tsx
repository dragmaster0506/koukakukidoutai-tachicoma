import { RefObject } from 'react'
import * as THREE from 'three'
import Leg from './Leg'

interface LegsProps {
  legRefs: [
    RefObject<THREE.Group | null>,
    RefObject<THREE.Group | null>,
    RefObject<THREE.Group | null>,
    RefObject<THREE.Group | null>,
  ]
}

export default function Legs({ legRefs }: LegsProps) {
  const [fl, fr, rl, rr] = legRefs
  return (
    <group>
      {/* Front-left */}
      <group position={[-0.75, -0.3, -0.45]} rotation={[0, 0, -0.7]}>
        <Leg ref={fl} isFront />
      </group>
      {/* Front-right (mirrored) */}
      <group position={[0.75, -0.3, -0.45]} rotation={[0, 0, 0.7]} scale={[-1, 1, 1]}>
        <Leg ref={fr} isFront />
      </group>
      {/* Rear-left */}
      <group position={[-0.75, -0.3, 0.55]} rotation={[0, 0, -0.7]}>
        <Leg ref={rl} />
      </group>
      {/* Rear-right (mirrored) */}
      <group position={[0.75, -0.3, 0.55]} rotation={[0, 0, 0.7]} scale={[-1, 1, 1]}>
        <Leg ref={rr} />
      </group>
    </group>
  )
}
