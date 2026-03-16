import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, Stage } from '@react-three/drei'
import { Model } from './components/IslaTerminada' // El componente generado por gltfjsx
import { Suspense } from 'react'

function App() {
  return (
    <div className='h-dvh'>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} >
        <Suspense fallback={null}> {/* Para manejar la carga del archivo */}
          <Environment files="./qwantani_moonrise_puresky_4k.exr" background={true} />
          <Stage environment="city" intensity={0.5}>
            <ambientLight intensity={0.5} />
            <Model />
          </Stage>
        </Suspense>
        <OrbitControls makeDefault
        autoRotate
        autoRotateSpeed={1}/>
      </Canvas>
    </div>
  )
}

export default App