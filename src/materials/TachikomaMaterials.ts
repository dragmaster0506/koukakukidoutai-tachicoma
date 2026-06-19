import * as THREE from 'three'

export function createBodyMaterial() {
  return new THREE.MeshStandardMaterial({
    color: '#5B9BD5',
    metalness: 0.35,
    roughness: 0.30,
    envMapIntensity: 1.2,
  })
}

export function createAccentMaterial() {
  return new THREE.MeshStandardMaterial({
    color: '#E8EEF4',
    metalness: 0.20,
    roughness: 0.45,
  })
}

export function createEyeMaterial() {
  return new THREE.MeshStandardMaterial({
    color: '#00CFFF',
    emissive: '#003F6B',
    emissiveIntensity: 0.6,
    metalness: 0.0,
    roughness: 0.1,
  })
}

export function createPinholeMaterial() {
  return new THREE.MeshStandardMaterial({
    color: '#050810',
    metalness: 0.8,
    roughness: 0.1,
  })
}

export function createDarkJointMaterial() {
  return new THREE.MeshStandardMaterial({
    color: '#1A2540',
    metalness: 0.6,
    roughness: 0.4,
    side: THREE.DoubleSide,
  })
}

export function createLegMaterial() {
  return new THREE.MeshStandardMaterial({
    color: '#5B9BD5',
    metalness: 0.35,
    roughness: 0.30,
    side: THREE.DoubleSide,
  })
}
