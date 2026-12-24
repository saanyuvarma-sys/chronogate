import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Hero3DSceneProps {
  faultInjected: boolean;
  onToggleFault?: () => void;
  fullBackground?: boolean;
}

function createPastelChipTexture(label: string, sub: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#fdf4ff');
  grad.addColorStop(1, '#ede9fe');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 12;
  ctx.strokeRect(24, 24, 464, 464);

  ctx.beginPath();
  ctx.arc(68, 68, 16, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();

  ctx.fillStyle = '#312342';
  ctx.font = '800 50px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 256, 232);

  ctx.fillStyle = accent;
  ctx.font = '700 38px "JetBrains Mono", monospace';
  ctx.fillText(sub, 256, 306);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  return tex;
}

export const Hero3DScene: React.FC<Hero3DSceneProps> = ({
  faultInjected,
  onToggleFault,
  fullBackground = false,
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

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;

    const camera = new THREE.PerspectiveCamera(width < 500 ? 48 : 38, width / height, 0.1, 100);
    camera.position.set(0, width < 500 ? 5.8 : 4.8, width < 500 ? 10.8 : 8.4);
    camera.lookAt(0, 0.15, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Dreamy Blush-Lavender-Violet Studio Lighting
    const hemi = new THREE.HemisphereLight(0xfdf2f8, 0xb99cfc, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
    keyLight.position.set(5, 10, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const blushLight = new THREE.PointLight(0xf9a8d4, 2.2, 16);
    blushLight.position.set(-4, 3, 4);
    scene.add(blushLight);

    const violetLight = new THREE.PointLight(0xa78bfa, 2.4, 16);
    violetLight.position.set(4, 3, -3);
    scene.add(violetLight);

    const boardGroup = new THREE.Group();
    scene.add(boardGroup);

    // 1. Silky Orchid-Lavender Glass Base Platform
    const baseGeo = new THREE.BoxGeometry(10.2, 0.28, 5.0);
    const baseMat = new THREE.MeshPhysicalMaterial({
      color: 0xe9d5ff,
      roughness: 0.22,
      metalness: 0.08,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.receiveShadow = true;
    boardGroup.add(baseMesh);

    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      roughness: 0.25,
      metalness: 0.45,
    });
    const trimGeo = new THREE.EdgesGeometry(baseGeo);
    boardGroup.add(new THREE.LineSegments(trimGeo, new THREE.LineBasicMaterial({ color: 0x9333ea })));

    // 2. Curved Glossy 3D Orchid-Violet Signal Cable
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.2, 0.25, 1.4),
      new THREE.Vector3(-2.4, 0.9, -1.3),
      new THREE.Vector3(0.0, 0.45, 1.5),
      new THREE.Vector3(2.4, 1.0, -1.2),
      new THREE.Vector3(4.2, 0.25, 1.2),
    ]);
    const cableGeo = new THREE.TubeGeometry(curve, 64, 0.09, 16, false);
    const cableMat = new THREE.MeshPhysicalMaterial({
      color: 0xc084fc,
      emissive: 0xa855f7,
      emissiveIntensity: 0.3,
      roughness: 0.2,
      clearcoat: 0.9,
    });
    const cable = new THREE.Mesh(cableGeo, cableMat);
    cable.castShadow = true;
    boardGroup.add(cable);

    // 3. Three Glossy Pastel 3D Silicon Chips
    const goldPinMat = new THREE.MeshStandardMaterial({
      color: 0xd8b4fe,
      roughness: 0.22,
      metalness: 0.78,
    });

    function createPastelChip(
      x: number,
      z: number,
      w: number,
      d: number,
      h: number,
      label: string,
      sub: string,
      accentStr: string,
      accentHex: number
    ) {
      const chip = new THREE.Group();
      chip.position.set(x, 0.14, z);

      const topTex = createPastelChipTexture(label, sub, accentStr);
      const sideMat = new THREE.MeshPhysicalMaterial({
        color: 0xfce7f3,
        roughness: 0.25,
        clearcoat: 0.6,
      });
      const topMat = new THREE.MeshPhysicalMaterial({
        map: topTex,
        roughness: 0.22,
        clearcoat: 0.7,
      });

      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [
        sideMat,
        sideMat,
        topMat,
        sideMat,
        sideMat,
        sideMat,
      ]);
      body.position.y = h / 2 + 0.05;
      body.castShadow = true;
      chip.add(body);

      const haloMat = new THREE.MeshStandardMaterial({
        color: accentHex,
        emissive: accentHex,
        emissiveIntensity: 0.55,
      });
      const halo = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.05, d + 0.08), haloMat);
      halo.position.y = 0.03;
      chip.add(halo);

      for (let i = -2; i <= 2; i++) {
        const pz = (i / 2.5) * (d * 0.42);
        const pinL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.1), goldPinMat);
        pinL.position.set(-w / 2 - 0.1, 0.07, pz);
        chip.add(pinL);

        const pinR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.1), goldPinMat);
        pinR.position.set(w / 2 + 0.1, 0.07, pz);
        chip.add(pinR);
      }

      boardGroup.add(chip);
      return { chip, haloMat };
    }

    const u1 = createPastelChip(-3.1, 0, 1.5, 1.5, 0.36, 'LAUNCH', 'CLK_L', '#9333ea', 0xa855f7);
    const u2 = createPastelChip(0, 0, 1.95, 1.7, 0.42, 'LOGIC', '4.2 ns', '#10b981', 0x34d399);
    const u3 = createPastelChip(3.1, 0, 1.5, 1.5, 0.36, 'CAPTURE', 'CLK_C', '#ec4899', 0xf472b6);

    // Floating Pastel Orbs & Corner Standoffs
    [
      [-4.6, -2.0],
      [4.6, -2.0],
      [-4.6, 2.0],
      [4.6, 2.0],
    ].forEach(([sx, sz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.36, 24), trimMat);
      post.position.set(sx, 0.18, sz);
      boardGroup.add(post);
    });

    // Racing 3D Data Packet Spheres along the curved cable!
    const packetMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x34d399,
      emissiveIntensity: 1.4,
    });
    const packets: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const pkt = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 24), packetMat);
      boardGroup.add(pkt);
      packets.push(pkt);
    }

    let targetRotX = 0.08;
    let targetRotY = -0.1;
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
      camera.position.set(0, w < 500 ? 5.8 : 4.8, w < 500 ? 10.8 : 8.4);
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

      boardGroup.rotation.x += (targetRotX - boardGroup.rotation.x) * 0.055;
      boardGroup.rotation.y += (targetRotY - boardGroup.rotation.y) * 0.055;
      const targetX = fullBackground && (container.clientWidth || 640) >= 900 ? 1.8 : 0;
      boardGroup.position.x += (targetX - boardGroup.position.x) * 0.06;
      boardGroup.position.y = Math.sin(t * 1.2) * 0.06;

      const pktColor = isFault ? 0xf43f5e : 0x34d399;
      packetMat.color.setHex(pktColor);
      packetMat.emissive.setHex(pktColor);
      cableMat.color.setHex(isFault ? 0xf43f5e : 0xc084fc);
      u2.haloMat.color.setHex(isFault ? 0xf43f5e : 0x34d399);
      u2.haloMat.emissive.setHex(isFault ? 0xf43f5e : 0x34d399);
      u3.haloMat.color.setHex(isFault ? 0xf43f5e : 0xf472b6);
      u3.haloMat.emissive.setHex(isFault ? 0xf43f5e : 0xf472b6);
      u1.haloMat.emissiveIntensity = 0.5 + Math.sin(t * 3.5) * 0.18;

      packets.forEach((pkt, idx) => {
        const phase = (t * (isFault ? 0.75 : 0.38) + idx * 0.333) % 1;
        const pt = curve.getPointAt(phase);
        pkt.position.copy(pt);
        if (isFault && phase > 0.65) {
          pkt.position.y += Math.sin(t * 30) * 0.12;
        }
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
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  return (
    <div
      className={
        fullBackground
          ? 'relative w-full h-full overflow-hidden'
          : 'relative w-full h-[270px] sm:h-[360px] lg:h-[420px] rounded-2xl overflow-hidden border border-white/80 shadow-inner'
      }
      style={{
        background:
          'linear-gradient(180deg, #fdeaf5 0%, #f3d8f7 38%, #d9b8fc 72%, #b99cfc 100%)',
      }}
    >
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing touch-none" />

      {!fullBackground && (
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/85 border border-purple-200 px-3 py-1 font-mono text-[9.5px] sm:text-[10px] font-bold text-purple-700 uppercase backdrop-blur shadow-sm">
            LIVE 3D SILICON STAGE • DRAG TO ORBIT
          </span>
        </div>
      )}

      {onToggleFault && (
        <button
          type="button"
          onClick={onToggleFault}
          className={`absolute bottom-3 right-3 z-20 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase shadow-md transition-all ${
            faultInjected
              ? 'bg-rose-500 hover:bg-rose-600 text-white border border-rose-300'
              : 'bg-white/90 hover:bg-white text-purple-700 border border-purple-200'
          }`}
        >
          {faultInjected ? 'FAULT ACTIVE: CLICK TO FIX' : 'INJECT 3D TIMING FAULT'}
        </button>
      )}
    </div>
  );
};
