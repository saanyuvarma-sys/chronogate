import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';

interface Hero3DSceneProps {
  faultInjected: boolean;
  onToggleFault?: () => void;
  fullBackground?: boolean;
}

function createPaperChipTexture(label: string, sub: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Matte cotton cardstock surface
  ctx.fillStyle = '#fbf8f2';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle drafting grid
  ctx.strokeStyle = 'rgba(120, 108, 92, 0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Perforated fold border
  ctx.strokeStyle = accent;
  ctx.lineWidth = 10;
  ctx.setLineDash([22, 12]);
  ctx.strokeRect(26, 26, 460, 460);
  ctx.setLineDash([]);

  // Registration pin-1 dot
  ctx.beginPath();
  ctx.arc(68, 68, 15, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();

  ctx.fillStyle = '#231f1a';
  ctx.font = '800 52px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 256, 234);

  ctx.fillStyle = accent;
  ctx.font = '700 38px "JetBrains Mono", monospace';
  ctx.fillText(sub, 256, 306);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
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

    const camera = new THREE.PerspectiveCamera(width < 500 ? 48 : 37, width / height, 0.1, 100);
    camera.position.set(0, width < 500 ? 5.9 : 4.85, width < 500 ? 11.0 : 8.5);
    camera.lookAt(0, 0.1, 0);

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
    renderer.toneMappingExposure = 1.02;
    container.appendChild(renderer.domElement);

    // Local Poly Haven CC0 1k studio HDRI for tactile cardstock & brass reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    let envMap: THREE.Texture | null = null;
    let isDisposed = false;
    const rgbeLoader = new RGBELoader();
    const hdriUrl = `${import.meta.env.BASE_URL}assets/hdri/studio_small_09_1k.hdr`;
    rgbeLoader.load(
      hdriUrl,
      (hdrTexture) => {
        if (isDisposed) {
          hdrTexture.dispose();
          pmrem.dispose();
          return;
        }
        envMap = pmrem.fromEquirectangular(hdrTexture).texture;
        scene.environment = envMap;
        scene.environmentIntensity = 0.58;
        hdrTexture.dispose();
        pmrem.dispose();
      },
      undefined,
      () => {
        pmrem.dispose();
      }
    );

    // Warm Architectural Daylight Lighting
    const hemi = new THREE.HemisphereLight(0xfffdf8, 0xd8cebd, 1.25);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.75);
    keyLight.position.set(5, 11, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd9e6f2, 0.75);
    rimLight.position.set(-6, 5, -4);
    scene.add(rimLight);

    const boardGroup = new THREE.Group();
    scene.add(boardGroup);

    // 1. Layered Corrugated Cardstock Base Platform
    const baseGeo = new THREE.BoxGeometry(10.2, 0.28, 5.0);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0xe9e1d2,
      roughness: 0.88,
      metalness: 0.02,
      envMapIntensity: 0.65,
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.receiveShadow = true;
    baseMesh.castShadow = true;
    boardGroup.add(baseMesh);

    // Inner recessed cotton mat sheet
    const matGeo = new THREE.BoxGeometry(9.6, 0.05, 4.4);
    const matMesh = new THREE.Mesh(
      matGeo,
      new THREE.MeshStandardMaterial({
        color: 0xfbf8f2,
        roughness: 0.92,
        metalness: 0.0,
      })
    );
    matMesh.position.y = 0.16;
    matMesh.receiveShadow = true;
    boardGroup.add(matMesh);

    const trimGeo = new THREE.EdgesGeometry(baseGeo);
    boardGroup.add(new THREE.LineSegments(trimGeo, new THREE.LineBasicMaterial({ color: 0xb9ac97 })));

    // 2. Curved Blueprint-Cobalt Signal Ribbon Wire
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.2, 0.28, 1.35),
      new THREE.Vector3(-2.4, 0.95, -1.2),
      new THREE.Vector3(0.0, 0.48, 1.45),
      new THREE.Vector3(2.4, 1.0, -1.15),
      new THREE.Vector3(4.2, 0.28, 1.15),
    ]);
    const cableGeo = new THREE.TubeGeometry(curve, 64, 0.085, 16, false);
    const cableMat = new THREE.MeshStandardMaterial({
      color: 0x2b5b84,
      roughness: 0.42,
      metalness: 0.2,
      envMapIntensity: 1.0,
    });
    const cable = new THREE.Mesh(cableGeo, cableMat);
    cable.castShadow = true;
    boardGroup.add(cable);

    // 3. Brass Corner Standoffs
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xb7791f,
      roughness: 0.28,
      metalness: 0.85,
      envMapIntensity: 1.35,
    });

    [
      [-4.6, -2.0],
      [4.6, -2.0],
      [-4.6, 2.0],
      [4.6, 2.0],
    ].forEach(([sx, sz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.36, 24), brassMat);
      post.position.set(sx, 0.2, sz);
      post.castShadow = true;
      boardGroup.add(post);
    });

    // 4. Three Papercraft Die-Cut IC Packages
    function createPaperChip(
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
      chip.position.set(x, 0.18, z);

      const topTex = createPaperChipTexture(label, sub, accentStr);
      const sideMat = new THREE.MeshStandardMaterial({
        color: 0xe3dac9,
        roughness: 0.9,
        metalness: 0.02,
      });
      const topMat = new THREE.MeshStandardMaterial({
        map: topTex,
        roughness: 0.82,
        metalness: 0.02,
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

      const haloMat = new THREE.MeshStandardMaterial({
        color: accentHex,
        roughness: 0.65,
        metalness: 0.15,
      });
      const halo = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.05, d + 0.1), haloMat);
      halo.position.y = 0.025;
      chip.add(halo);

      for (let i = -2; i <= 2; i++) {
        const pz = (i / 2.5) * (d * 0.42);
        const pinL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.09), brassMat);
        pinL.position.set(-w / 2 - 0.1, 0.06, pz);
        chip.add(pinL);

        const pinR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.09), brassMat);
        pinR.position.set(w / 2 + 0.1, 0.06, pz);
        chip.add(pinR);
      }

      boardGroup.add(chip);
      return { chip, haloMat };
    }

    const u1 = createPaperChip(-3.1, 0, 1.5, 1.5, 0.36, 'LAUNCH', 'CLK_L', '#2b5b84', 0x2b5b84);
    const u2 = createPaperChip(0, 0, 1.95, 1.7, 0.44, 'LOGIC', '4.2 ns', '#2e6f56', 0x2e6f56);
    const u3 = createPaperChip(3.1, 0, 1.5, 1.5, 0.36, 'CAPTURE', 'CLK_C', '#c84b31', 0xc84b31);

    // 5. Paper-Seal Data Packet Beads traveling along the curve
    const packetMat = new THREE.MeshStandardMaterial({
      color: 0x2e6f56,
      emissive: 0x2e6f56,
      emissiveIntensity: 0.25,
      roughness: 0.35,
      metalness: 0.1,
    });
    const packets: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const pkt = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), packetMat);
      pkt.castShadow = true;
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
        targetRotY = nx * 0.38;
        targetRotX = 0.08 + ny * 0.22;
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
      camera.fov = w < 500 ? 48 : 37;
      camera.position.set(0, w < 500 ? 5.9 : 4.85, w < 500 ? 11.0 : 8.5);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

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
      boardGroup.position.y = prefersReducedMotion ? 0 : Math.sin(t * 1.1) * 0.05;

      const pktColor = isFault ? 0xc84b31 : 0x2e6f56;
      packetMat.color.setHex(pktColor);
      packetMat.emissive.setHex(pktColor);
      cableMat.color.setHex(isFault ? 0xc84b31 : 0x2b5b84);
      u1.haloMat.color.setHex(0x2b5b84);
      u2.haloMat.color.setHex(isFault ? 0xc84b31 : 0x2e6f56);
      u3.haloMat.color.setHex(isFault ? 0xc84b31 : 0xb7791f);

      packets.forEach((pkt, idx) => {
        const speed = prefersReducedMotion ? 0 : isFault ? 0.65 : 0.34;
        const phase = (t * speed + idx * 0.333) % 1;
        const pt = curve.getPointAt(phase);
        pkt.position.copy(pt);
        pkt.rotation.y = t * 1.4;
        pkt.rotation.x = t * 0.8;
        if (!prefersReducedMotion && isFault && phase > 0.65) {
          pkt.position.y += Math.sin(t * 28) * 0.1;
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      if (envMap) {
        envMap.dispose();
        scene.environment = null;
      }
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  return (
    <div
      className={
        fullBackground
          ? 'relative w-full h-full overflow-hidden'
          : 'relative w-full h-[270px] sm:h-[360px] lg:h-[420px] rounded-xl overflow-hidden border border-[#d5cab8]'
      }
      style={{
        background: 'linear-gradient(135deg, #f8f3ea 0%, #ede6d8 55%, #e3dac9 100%)',
      }}
    >
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing touch-none" />

      {!fullBackground && (
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[#fbf8f2]/90 border border-[#d5cab8] px-3 py-1 font-mono text-[9.5px] sm:text-[10px] font-bold text-[#2b5b84] uppercase">
            Interactive 3D Paperboard Stage • Drag to Orbit
          </span>
        </div>
      )}

      {onToggleFault && (
        <button
          type="button"
          onClick={onToggleFault}
          className={`absolute bottom-3 right-3 z-20 rounded-md px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase transition-all ${
            faultInjected
              ? 'bg-[#c84b31] hover:bg-[#ad3e27] text-white border border-[#92321e] shadow-md'
              : 'hw-key text-[#2b5b84]'
          }`}
        >
          {faultInjected ? 'Fault Active: Click to Fix' : 'Inject 3D Timing Fault'}
        </button>
      )}
    </div>
  );
};
