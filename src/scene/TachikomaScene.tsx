import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Grid } from '@react-three/drei'
import Tachikoma from '../model/Tachikoma'

export default function TachikomaScene() {
  return (
    <Canvas
      camera={{ position: [3.5, 2.2, 5.0], fov: 45, near: 0.1, far: 100 }}
      shadows
      style={{ width: '100%', height: '100%' }}
    >
      <color attach="background" args={['#060B14']} />

      {/* Ambient light - deep blue tint */}
      <ambientLight color="#0D1B3E" intensity={0.8} />

      {/* Key light - main illumination */}
      <directionalLight
        color="#FFFFFF"
        intensity={2.2}
        position={[-4, 6, 4]}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={0.1}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />

      {/* Fill light - cooler blue */}
      <directionalLight color="#4488BB" intensity={0.8} position={[5, 2, -3]} />

      {/* Rim light - cyan for cyberpunk edge glow */}
      <pointLight color="#00CFFF" intensity={1.5} position={[0, 3, -5]} distance={12} />

      {/* Face highlight */}
      <pointLight color="#00CFFF" intensity={0.5} position={[0, 0.5, -2.5]} distance={4} />

      <Environment preset="city" />

      {/* Floor grid */}
      <Grid
        position={[0, 0, 0]}
        args={[20, 20]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#0D2040"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#0D3060"
        fadeDistance={15}
        fadeStrength={1}
        followCamera={false}
        infiniteGrid
      />

      {/* Shadow-receiving floor plane */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#060B14" transparent opacity={0} />
      </mesh>

      <Tachikoma />

      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={2.5}
        maxDistance={12.0}
        maxPolarAngle={Math.PI * 0.82}
        autoRotate
        autoRotateSpeed={0.4}
        target={[0, 1.0, 0]}
      />
    </Canvas>
  )
}
