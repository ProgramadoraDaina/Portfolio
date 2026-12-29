"use client";

import { useLayoutEffect } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

export default function Avatar() {
  const { scene, nodes } = useGLTF("/models/Daina Modelo.glb");

  useLayoutEffect(() => {
    // ✅ Definimos la función helper 'deg'
    const deg = THREE.MathUtils.degToRad;

    // --- COLUMNA Y POSTURA ---
    if (nodes.J_Bip_C_Spine) {
      nodes.J_Bip_C_Spine.rotation.x = deg(-5);
    }
    if (nodes.J_Bip_C_Chest) {
      nodes.J_Bip_C_Chest.rotation.x = deg(-5);
    }

    // --- BRAZO IZQUIERDO ---
    if (nodes.J_Bip_L_UpperArm) {
      nodes.J_Bip_L_UpperArm.rotation.z = deg(-70); // Bajar brazo
      nodes.J_Bip_L_UpperArm.rotation.x = deg(15);  // Adelante
      nodes.J_Bip_L_UpperArm.rotation.y = deg(10);  // Rotación natural
    }
    if (nodes.J_Bip_L_LowerArm) {
      nodes.J_Bip_L_LowerArm.rotation.y = deg(0);  // Doblar codo
      nodes.J_Bip_L_LowerArm.rotation.x = deg(55);  // Doblar codo
    }

// --- BRAZO DERECHO ---
    if (nodes.J_Bip_R_UpperArm) {

      nodes.J_Bip_R_UpperArm.rotation.z = deg(35);   // Bajar brazo

      nodes.J_Bip_R_UpperArm.rotation.x = deg(75);   // Adelante

      nodes.J_Bip_R_UpperArm.rotation.y = deg(-5);  // Rotación natural
    }

    if (nodes.J_Bip_R_LowerArm) {

      nodes.J_Bip_R_LowerArm.rotation.y = deg(0);  // Doblar codo

      nodes.J_Bip_R_LowerArm.rotation.x = deg(95);  // Doblar codo
    }

    // --- CABEZA ---
    if (nodes.J_Bip_C_Head) {
      nodes.J_Bip_C_Head.rotation.x = deg(-15);
      nodes.J_Bip_C_Head.rotation.y = deg(0);
    }
  }, [nodes]);

  return (
  <primitive 
    object={scene} 
    scale={1.8} 
    position={[-0.05, -1.35, 0]} // X subió a -0.3 (mueve a la derecha), Y subió a -0.8 (mueve hacia arriba)
    rotation={[0, 0.4, 0]}     // Y en 0.4 hace que gire a la derecha
  />
);
}

useGLTF.preload("/models/Daina Modelo.glb");