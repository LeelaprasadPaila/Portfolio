'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function NeuralCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    camera.position.z = 5;

    const particleCount = 100;
    const maxDistSq = 2.35 * 2.35;
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 10;
      positions[i3 + 1] = (Math.random() - 0.5) * 10;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;

      velocities[i3] = (Math.random() - 0.5) * 0.011;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.011;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.011;
    }

    // Neuron Nodes
    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const nodeMaterial = new THREE.PointsMaterial({
      color: 0x22d3ee,
      size: 0.08,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Points(nodeGeometry, nodeMaterial));

    // Synaptic Axon Connections
    const maxSegments = (particleCount * (particleCount - 1)) / 2;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineGeometry = new THREE.BufferGeometry();
    const linePosAttr = new THREE.BufferAttribute(linePositions, 3);
    linePosAttr.setUsage(THREE.DynamicDrawUsage);
    lineGeometry.setAttribute('position', linePosAttr);
    lineGeometry.setDrawRange(0, 0);

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    // Nerve Action-Potential Pulses (traveling along active connections)
    const pulseCount = 48;
    const pulsePositions = new Float32Array(pulseCount * 3);
    const pulseGeometry = new THREE.BufferGeometry();
    const pulsePosAttr = new THREE.BufferAttribute(pulsePositions, 3);
    pulsePosAttr.setUsage(THREE.DynamicDrawUsage);
    pulseGeometry.setAttribute('position', pulsePosAttr);

    const pulseMaterial = new THREE.PointsMaterial({
      color: 0xf2b880,
      size: 0.14,
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Points(pulseGeometry, pulseMaterial));

    const activeEdges: Array<[number, number]> = [];
    const pulses = Array.from({ length: pulseCount }, (_, idx) => ({
      from: idx % particleCount,
      to: (idx + 1) % particleCount,
      t: Math.random(),
      speed: 0.018 + Math.random() * 0.025,
    }));

    const updateLinesAndEdges = () => {
      let vertexCount = 0;
      let offset = 0;
      activeEdges.length = 0;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const ix = positions[i3];
        const iy = positions[i3 + 1];
        const iz = positions[i3 + 2];

        for (let j = i + 1; j < particleCount; j++) {
          const j3 = j * 3;
          const dx = ix - positions[j3];
          const dy = iy - positions[j3 + 1];
          const dz = iz - positions[j3 + 2];
          if (dx * dx + dy * dy + dz * dz < maxDistSq) {
            activeEdges.push([i, j]);
            linePositions[offset] = ix;
            linePositions[offset + 1] = iy;
            linePositions[offset + 2] = iz;
            linePositions[offset + 3] = positions[j3];
            linePositions[offset + 4] = positions[j3 + 1];
            linePositions[offset + 5] = positions[j3 + 2];
            offset += 6;
            vertexCount += 2;
          }
        }
      }
      lineGeometry.setDrawRange(0, vertexCount);
      linePosAttr.needsUpdate = true;
    };

    const updatePulses = () => {
      if (activeEdges.length === 0) return;

      for (let p = 0; p < pulseCount; p++) {
        const pulse = pulses[p];
        pulse.t += pulse.speed;

        if (pulse.t >= 1) {
          // Propagate signal forward to a connected edge from `pulse.to`
          const nextCandidates = activeEdges.filter(
            ([a, b]) => a === pulse.to || b === pulse.to
          );
          if (nextCandidates.length > 0) {
            const [a, b] = nextCandidates[Math.floor(Math.random() * nextCandidates.length)];
            pulse.from = pulse.to;
            pulse.to = a === pulse.to ? b : a;
          } else {
            const [a, b] = activeEdges[Math.floor(Math.random() * activeEdges.length)];
            pulse.from = a;
            pulse.to = b;
          }
          pulse.t = 0;
        }

        const f3 = pulse.from * 3;
        const t3 = pulse.to * 3;
        const p3 = p * 3;
        const t = pulse.t;

        pulsePositions[p3] = positions[f3] + (positions[t3] - positions[f3]) * t;
        pulsePositions[p3 + 1] = positions[f3 + 1] + (positions[t3 + 1] - positions[f3 + 1]) * t;
        pulsePositions[p3 + 2] = positions[f3 + 2] + (positions[t3 + 2] - positions[f3 + 2]) * t;
      }

      pulsePosAttr.needsUpdate = true;
    };

    let rafId: number | null = null;
    let disposed = false;

    const animate = () => {
      if (disposed || document.hidden) return;
      rafId = requestAnimationFrame(animate);

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        positions[idx] += velocities[idx];
        positions[idx + 1] += velocities[idx + 1];
        positions[idx + 2] += velocities[idx + 2];

        if (Math.abs(positions[idx]) > 5) velocities[idx] *= -1;
        if (Math.abs(positions[idx + 1]) > 5) velocities[idx + 1] *= -1;
        if (Math.abs(positions[idx + 2]) > 5) velocities[idx + 2] *= -1;
      }

      nodeGeometry.attributes.position.needsUpdate = true;
      scene.rotation.y += 0.0007;
      scene.rotation.x = Math.sin(Date.now() * 0.00025) * 0.06;

      updateLinesAndEdges();
      updatePulses();
      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      updateLinesAndEdges();
      updatePulses();
      renderer.render(scene, camera);
    } else {
      updateLinesAndEdges();
      animate();
    }

    const onVisibility = () => {
      if (reducedMotion || disposed) return;
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (rafId === null) {
        animate();
      }
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      pulseGeometry.dispose();
      pulseMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
