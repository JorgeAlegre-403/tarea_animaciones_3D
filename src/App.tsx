import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, Stage } from '@react-three/drei'
import { IslaTerminada } from './components/IslaTerminada'
import { Suspense } from 'react'
import './index.css'
import { Header } from './components/Header'
import { Button } from './components/ui/button'

function App() {
  return (
    <div className='min-h-screen flex flex-col'>
      <Header />

      <main className="flex-1 relative">
        <Canvas
          camera={{ position: [0, 4, 20], fov: 50 }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: -1,
            pointerEvents: "none"
          }}
        >
          <Suspense fallback={null}>
            <Environment files="./qwantani_moonrise_puresky_4k.exr" background={true} />
            <Stage environment="city" intensity={0.5} adjustCamera={false}>
              <ambientLight intensity={0.5} />
              <IslaTerminada scale={0.5} position-y={1.5} />
            </Stage>
          </Suspense>
          <OrbitControls makeDefault autoRotate autoRotateSpeed={0.5} enableZoom={false} />
        </Canvas>

        <section className="container mx-auto px-6 py-20 flex flex-col items-center text-center">
          <h1 className='text-5xl text-black md:text-6xl font-bold mb-6'>
            IES Albarregas 3D
          </h1>
          <p className='text-lg md:text-xl text-black max-w-xl mb-8'>
            Un proyecto educativo enfocado en el diseño y desarrollo de experiencias web 3D.
          </p>
          <div className="flex gap-4">
            <Button size="lg">Ver Proyecto</Button>
            <Button size="lg" variant="outline">Más Info</Button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App