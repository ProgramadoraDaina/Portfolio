"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Avatar from "./components/Avatar.jsx";

export default function Home() {
  return (
    <main style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <div style={{ position: "absolute", top: 20, left: 20, zIndex: 10 }}>
        <h1>Portfolio de Daina</h1>
        <p>Bienvenido a mi portfolio.</p>
      </div>

      {/* 
        position: [eje X (izquierda/derecha), eje Y (altura), eje Z (distancia/zoom)]
        - X = 0.5 desplaza levemente la vista a la derecha para empujar el modelo a la izquierda.
        - Y = 1.2 eleva la cámara a la altura del cuello/rostro.
        - Z = 2.0 mantiene la distancia justa para encuadrar el busto.
      */}
      <Canvas camera={{ position: [0.5, 1.2, 2.0], fov: 40 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        
        <Suspense fallback={null}>
          <Avatar />
        </Suspense>

        {/* Apuntamos el centro de la cámara exactamente al rostro/pecho */}
        <OrbitControls enableZoom={false} target={[0.9, 0.8, 0]} />
        <Environment preset="city" />
      </Canvas>
    </main>
  );
}