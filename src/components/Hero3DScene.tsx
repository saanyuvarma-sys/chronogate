import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Hero3DSceneProps {
  faultInjected: boolean;
  onToggleFault?: () => void;
}

function createPcbTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Rich FR-4 emerald solder-mask base
  ctx.fillStyle = '#0e2d1f';
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle fiberglass weave & copper ground pour zones
  ctx.fillStyle = 'rgba(22, 68, 46, 0.55)';
  ctx.fillRect(48, 36, 928, 440);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 1024; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y < 512; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Gold PCB border trace & crisp high-contrast silkscreen labels
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 3.5;
  ctx.strokeRect(24, 24, 976, 464);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 20px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.fillText('CHRONOGATE CG-4000  •  SILICON TIMING BENCH', 48, 62);

  ctx.font = '700 16px "JetBrains Mono", monospace';
  ctx.fillStyle = '#5eead4';
  ctx.fillText('U1: LAUNCH_FF', 168, 378);
  ctx.fillStyle = '#86efac';
  ctx.fillText('U2: COMB_LUT', 454, 386);
  ctx.fillStyle = '#fdba74';
  ctx.fillText('U3: CAPTURE_FF', 750, 378);
  ctx.fillStyle = '#fde68a';
  ctx.fillText('Y1: 100MHz', 62, 442);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  return tex;
}

function createChipTopTexture(label: string, sub: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#181a1f';
  ctx.fillRect(0, 0, 512, 512);

  // Crisp metallic accent border
  ctx.strokeStyle = accent;
  ctx.lineWidth = 10;
  ctx.strokeRect(22, 22, 468, 468);

  // Pin-1 dimple
  ctx.beginPath();
  ctx.arc(68, 68, 18, 0, Math.PI * 2);
  ctx.fillStyle = '#09090b';
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.stroke();

  // High-contrast crisp laser markings
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 52px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 256, 236);

  ctx.fillStyle = accent;
  ctx.font = '700 40px "JetBrains Mono", monospace';
  ctx.fillText(sub, 256, 312);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  return tex;
}

export const Hero3DScene: React.FC<Hero3DSceneProps> = ({
  faultInjected,
  onToggleFault,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const faultRef = useRef(faultInjected);

  useEffect(() => {
    faultRef.current = faultInjected;
  }, [faultInjected]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b1611, 0.032);

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;

    const camera = new THREE.PerspectiveCamera(width < 500 ? 48 : 38, width / height, 0.1, 100);
    camera.position.set(0, width < 500 ? 6.2 : 5.4, width < 500 ? 11.2 : 8.8);
    camera.lookAt(0, 0.15, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio Three-Point Lighting
    const hemi = new THREE.HemisphereLight(0xe2f8ee, 0x09120e, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffcf2, 2.2);
    keyLight.position.set(5, 11, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimTeal = new THREE.PointLight(0x2dd4bf, 2.6, 16);
    rimTeal.position.set(-4.5, 3.2, -3.5);
    scene.add(rimTeal);

    const rimWarm = new THREE.PointLight(0xf97316, 2.4, 16);
    rimWarm.position.set(4.5, 3.2, 3.5);
    scene.add(rimWarm);

    const boardGroup = new THREE.Group();
    scene.add(boardGroup);

    // 1. Realistic FR-4 PCB with Procedural Solder-Mask + Silkscreen Texture
    const pcbTex = createPcbTexture();
    const pcbGeo = new THREE.BoxGeometry(10.8, 0.24, 5.4);
    const pcbMat = new THREE.MeshPhysicalMaterial({
      map: pcbTex,
      roughness: 0.42,
      metalness: 0.12,
      clearcoat: 0.45,
      clearcoatRoughness: 0.28,
    });
    const pcb = new THREE.Mesh(pcbGeo, pcbMat);
    pcb.receiveShadow = true;
    boardGroup.add(pcb);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.2,
      metalness: 0.92,
    });
    const leadMat = new THREE.MeshStandardMaterial({
      color: 0xe4e4e7,
      roughness: 0.22,
      metalness: 0.9,
    });

    function createChip3D(
      x: number,
      z: number,
      w: number,
      d: number,
      h: number,
      label: string,
      sub: string,
      accentHexStr: string,
      accentHex: number
    ) {
      const chip = new THREE.Group();
      chip.position.set(x, 0.12, z);

      const topTex = createChipTopTexture(label, sub, accentHexStr);
      const sideMat = new THREE.MeshPhysicalMaterial({
        color: 0x1a1c21,
        roughness: 0.35,
        metalness: 0.15,
        clearcoat: 0.3,
      });
      const topMat = new THREE.MeshPhysicalMaterial({
        map: topTex,
        roughness: 0.32,
        metalness: 0.2,
        clearcoat: 0.4,
      });

      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [
        sideMat,
        sideMat,
        topMat,
        sideMat,
        sideMat,
        sideMat,
      ]);
      body.position.y = h / 2 + 0.04;
      body.castShadow = true;
      body.receiveShadow = true;
      chip.add(body);

      // Subtle glowing status underglow ring
      const glowMat = new THREE.MeshStandardMaterial({
        color: accentHex,
        emissive: accentHex,
        emissiveIntensity: 0.8,
        roughness: 0.2,
      });
      const glowRing = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.04, d + 0.06), glowMat);
      glowRing.position.y = 0.03;
      chip.add(glowRing);

      // Gull-wing metallic pins
      for (let i = -3; i <= 3; i++) {
        const pz = (i / 3.5) * (d * 0.44);
        const pinL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.09), leadMat);
        pinL.position.set(-w / 2 - 0.1, 0.06, pz);
        chip.add(pinL);

        const pinR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.09), leadMat);
        pinR.position.set(w / 2 + 0.1, 0.06, pz);
        chip.add(pinR);
      }

      for (let i = -3; i <= 3; i++) {
        const px = (i / 3.5) * (w * 0.44);
        const pinF = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 0.24), leadMat);
        pinF.position.set(px, 0.06, d / 2 + 0.1);
        chip.add(pinF);

        const pinB = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 0.24), leadMat);
        pinB.position.set(px, 0.06, -d / 2 - 0.1);
        chip.add(pinB);
      }

      boardGroup.add(chip);
      return { chip, glowMat };
    }

    const u1 = createChip3D(-3.2, 0, 1.55, 1.55, 0.34, 'U1:DFF_L', 'LAUNCH', '#2dd4bf', 0x2dd4bf);
    const u2 = createChip3D(0, 0, 2.05, 1.75, 0.4, 'U2:LUT', '4.2 ns', '#4ade80', 0x4ade80);
    const u3 = createChip3D(3.2, 0, 1.55, 1.55, 0.34, 'U3:DFF_C', 'CAPTURE', '#fb923c', 0xf97316);

    // Corner Gold Standoffs
    [
      [-4.95, -2.25],
      [4.95, -2.25],
      [-4.95, 2.25],
      [4.95, 2.25],
    ].forEach(([sx, sz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.36, 24), goldMat);
      post.position.set(sx, 0.18, sz);
      post.castShadow = true;
      boardGroup.add(post);
    });

    // Metallic Crystal Oscillator Can
    const osc = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.46, 28), leadMat);
    osc.position.set(-3.2, 0.35, 1.55);
    osc.castShadow = true;
    boardGroup.add(osc);

    // Raised Copper Traces
    const trace1 = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.035, 0.14), goldMat);
    trace1.position.set(-1.6, 0.14, 0);
    boardGroup.add(trace1);

    const trace2 = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.035, 0.14), goldMat);
    trace2.position.set(1.6, 0.14, 0);
    boardGroup.add(trace2);

    // Smooth Glowing Data Packet Spheres
    const packetMat = new THREE.MeshStandardMaterial({
      color: 0x4ade80,
      emissive: 0x4ade80,
      emissiveIntensity: 1.8,
      roughness: 0.1,
    });
    const packets: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const pkt = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 24), packetMat);
      pkt.position.set(-3.2, 0.34, 0);
      boardGroup.add(pkt);
      packets.push(pkt);
    }

    // Silky-smooth damped mouse parallax + drag orbit
    let targetRotX = 0.08;
    let targetRotY = -0.12;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        targetRotY += dx * 0.007;
        targetRotX = Math.max(-0.4, Math.min(0.5, targetRotX + dy * 0.005));
        prevX = e.clientX;
        prevY = e.clientY;
      } else {
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotY = nx * 0.42;
        targetRotX = 0.08 + ny * 0.25;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.fov = w < 500 ? 48 : 38;
      camera.position.set(0, w < 500 ? 6.2 : 5.4, w < 500 ? 11.2 : 8.8);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const isFault = faultRef.current;

      // Ultra-smooth critically damped interpolation
      boardGroup.rotation.x += (targetRotX - boardGroup.rotation.x) * 0.055;
      boardGroup.rotation.y += (targetRotY - boardGroup.rotation.y) * 0.055;
      boardGroup.position.y = Math.sin(t * 1.1) * 0.05;

      const pktColor = isFault ? 0xf43f5e : 0x4ade80;
      packetMat.color.setHex(pktColor);
      packetMat.emissive.setHex(pktColor);
      u2.glowMat.color.setHex(isFault ? 0xf43f5e : 0x4ade80);
      u2.glowMat.emissive.setHex(isFault ? 0xf43f5e : 0x4ade80);
      u3.glowMat.color.setHex(isFault ? 0xf43f5e : 0xf97316);
      u3.glowMat.emissive.setHex(isFault ? 0xf43f5e : 0xf97316);
      u1.glowMat.emissiveIntensity = 0.65 + Math.sin(t * 3.5) * 0.2;

      packets.forEach((pkt, idx) => {
        const phase = (t * (isFault ? 0.85 : 0.45) + idx * 0.333) % 1;
        pkt.position.x = -3.2 + phase * 6.4;
        pkt.position.y = 0.3 + Math.sin(phase * Math.PI) * 0.12;
        pkt.position.z = isFault && phase > 0.68 ? Math.sin(t * 28) * 0.14 : 0;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      pcbTex.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  return (
    <div className="relative w-full h-[270px] sm:h-[360px] lg:h-[430px] rounded-md overflow-hidden border border-[#2d4a3b] bg-[#0b1611] shadow-[inset_0_4px_20px_rgba(0,0,0,0.75)]">
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing touch-none" />

      <div className="pointer-events-none absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-center gap-2">
        <span className="rounded bg-black/75 border border-emerald-500/35 px-2 py-1 font-mono text-[9px] sm:text-[10px] font-bold text-teal-300 uppercase backdrop-blur">
          LIVE WEBGL 3D SILICON STAGE • DRAG TO ORBIT
        </span>
      </div>

      {onToggleFault && (
        <button
          type="button"
          onClick={onToggleFault}
          className={`absolute bottom-3 right-3 rounded px-3 py-1.5 font-mono text-[10.5px] font-bold uppercase shadow-lg transition-all ${
            faultInjected
              ? 'bg-rose-600 hover:bg-rose-700 text-white border border-rose-400'
              : 'bg-zinc-900/90 hover:bg-zinc-800 text-amber-300 border border-amber-400/50'
          }`}
        >
          {faultInjected ? 'FAULT ACTIVE: CLICK TO FIX' : 'INJECT 3D TIMING FAULT'}
        </button>
      )}
    </div>
  );
};
