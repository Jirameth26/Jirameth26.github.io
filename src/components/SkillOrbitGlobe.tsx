"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";

interface OrbitSkill {
  id: string;
  name: string;
  category: string;
  iconUrl?: string;
  shortCode: string;
  ringIndex: number;
  baseAngle: number;
}

interface RingSpec {
  radiusScale: number;
  tiltX: number;
  tiltZ: number;
  speed: number;
  stroke: string;
}

interface ProjectedNode {
  skill: OrbitSkill;
  sx: number;
  sy: number;
  z: number;
  radius: number;
  opacity: number;
}

const RINGS: RingSpec[] = [
  {
    radiusScale: 0.88,
    tiltX: 0.38,
    tiltZ: 0.0,
    speed: 0.24,
    stroke: "rgba(130, 180, 248, 0.28)",
  },
  {
    radiusScale: 1.06,
    tiltX: 0.32,
    tiltZ: -0.44,
    speed: -0.18,
    stroke: "rgba(91, 148, 235, 0.22)",
  },
  {
    radiusScale: 1.22,
    tiltX: 0.32,
    tiltZ: 0.44,
    speed: 0.14,
    stroke: "rgba(130, 180, 248, 0.16)",
  },
];

function getShortCode(name: string) {
  if (name.startsWith("SQL")) return "SQL";
  if (name.startsWith("UML")) return "UML";
  return name.slice(0, 2).toUpperCase();
}

function rotatePoint(
  x: number,
  y: number,
  z: number,
  rx: number,
  ry: number,
): [number, number, number] {
  // Rotate around Y
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  // Rotate around X
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = y * cx - z1 * sx;
  const z2 = y * sx + z1 * cx;
  return [x1, y2, z2];
}

function applyRingTilt(
  x: number,
  y: number,
  z: number,
  tiltX: number,
  tiltZ: number,
): [number, number, number] {
  // Tilt around X
  const cx = Math.cos(tiltX);
  const sx = Math.sin(tiltX);
  const y1 = y * cx - z * sx;
  const z1 = y * sx + z * cx;
  // Tilt around Z
  const cz = Math.cos(tiltZ);
  const sz = Math.sin(tiltZ);
  const x2 = x * cz - y1 * sz;
  const y2 = x * sz + y1 * cz;
  return [x2, y2, z1];
}

export default function SkillOrbitGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hovered, setHovered] = useState<{
    name: string;
    category: string;
    x: number;
    y: number;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const skills: OrbitSkill[] = useMemo(() => {
    const flat = portfolioData.skillGroups.flatMap((group) =>
      group.items.map((item) => ({
        name: item.name,
        category: group.title,
        iconUrl: item.iconUrl,
      })),
    );

    const perRing: OrbitSkill[][] = [[], [], []];
    flat.forEach((item, idx) => {
      const ringIndex = idx % 3;
      perRing[ringIndex].push({
        id: `${item.category}-${item.name}`,
        name: item.name,
        category: item.category,
        iconUrl: item.iconUrl,
        shortCode: getShortCode(item.name),
        ringIndex,
        baseAngle: 0,
      });
    });

    perRing.forEach((ringList, rIdx) => {
      const n = ringList.length;
      ringList.forEach((skill, i) => {
        skill.baseAngle = (i / n) * Math.PI * 2 + rIdx * 0.65;
      });
    });

    return perRing.flat();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Preload SVG/PNG skill icons once
    const imageMap = new Map<string, HTMLImageElement>();
    skills.forEach((skill) => {
      if (!skill.iconUrl) return;
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = skill.iconUrl;
      imageMap.set(skill.id, img);
    });

    let width = container.clientWidth || 640;
    let height = container.clientHeight || 440;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth || 640;
      height = container.clientHeight || 440;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Pause rAF when offscreen to save CPU/GPU
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    // 3D rotation & drag state (symmetrical centered resting angle)
    let rotX = 0.14;
    let rotY = 0;
    let velX = 0;
    let velY = 0;
    let dragging = false;
    let lastPtrX = 0;
    let lastPtrY = 0;
    let hoveredId: string | null = null;
    let projectedNodes: ProjectedNode[] = [];
    let orbitTime = 0;

    const handlePointerDown = (e: PointerEvent) => {
      // On touch devices, let vertical swipes scroll the page natively (touch-pan-y)
      dragging = true;
      setIsDragging(true);
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
      if (e.pointerType === "mouse") {
        canvas.setPointerCapture(e.pointerId);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      if (dragging) {
        const dx = e.clientX - lastPtrX;
        const dy = e.clientY - lastPtrY;
        lastPtrX = e.clientX;
        lastPtrY = e.clientY;

        if (e.pointerType === "touch") {
          // Only spin horizontally on touch so vertical scroll never gets trapped
          rotY += dx * 0.008;
          velY = dx * 0.0035;
        } else {
          rotY += dx * 0.0065;
          rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.0065));
          velY = dx * 0.003;
          velX = dy * 0.003;
        }

        if (hoveredId !== null) {
          hoveredId = null;
          setHovered(null);
        }
        return;
      }

      // Hit-test orbiting skill medallions front-to-back
      let found: ProjectedNode | null = null;
      for (let i = projectedNodes.length - 1; i >= 0; i--) {
        const node = projectedNodes[i];
        const dist = Math.hypot(mx - node.sx, my - node.sy);
        if (dist <= node.radius + 6) {
          found = node;
          break;
        }
      }

      if (found) {
        if (hoveredId !== found.skill.id) {
          hoveredId = found.skill.id;
        }
        setHovered({
          name: found.skill.name,
          category: found.skill.category,
          x: found.sx,
          y: found.sy - found.radius - 10,
        });
      } else if (hoveredId !== null) {
        hoveredId = null;
        setHovered(null);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      setIsDragging(false);
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    const handlePointerLeave = () => {
      if (!dragging && hoveredId !== null) {
        hoveredId = null;
        setHovered(null);
      }
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerUp);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    const drawRingHalf = (
      cx: number,
      cy: number,
      baseR: number,
      fov: number,
      ring: RingSpec,
      frontHalf: boolean,
    ) => {
      const steps = 72;
      const r = baseR * ring.radiusScale;
      ctx.beginPath();
      let started = false;

      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const [tx, ty, tz] = applyRingTilt(
          Math.cos(a) * r,
          0,
          Math.sin(a) * r,
          ring.tiltX,
          ring.tiltZ,
        );
        const [rx, ry, rz] = rotatePoint(tx, ty, tz, rotX, rotY);
        const isFront = rz >= 0;
        if (isFront !== frontHalf) {
          started = false;
          continue;
        }
        const scale = fov / (fov + rz);
        const sx = cx + rx * scale;
        const sy = cy + ry * scale;
        if (!started) {
          ctx.moveTo(sx, sy);
          started = true;
        } else {
          ctx.lineTo(sx, sy);
        }
      }

      ctx.strokeStyle = ring.stroke;
      ctx.lineWidth = frontHalf ? 1.2 : 0.9;
      ctx.stroke();
    };

    const drawPlanetCore = (
      cx: number,
      cy: number,
      planetR: number,
      fov: number,
    ) => {
      // Outer atmospheric sapphire halo
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        planetR * 0.65,
        cx,
        cy,
        planetR * 1.95,
      );
      halo.addColorStop(0, "rgba(42, 86, 150, 0.42)");
      halo.addColorStop(0.5, "rgba(27, 54, 93, 0.2)");
      halo.addColorStop(1, "rgba(4, 6, 11, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, planetR * 1.95, 0, Math.PI * 2);
      ctx.fill();

      // Shaded 3D sapphire sphere body
      const sphereGrad = ctx.createRadialGradient(
        cx - planetR * 0.32,
        cy - planetR * 0.34,
        planetR * 0.12,
        cx,
        cy,
        planetR,
      );
      sphereGrad.addColorStop(0, "#4f8be0");
      sphereGrad.addColorStop(0.42, "#1B365D");
      sphereGrad.addColorStop(0.82, "#0b1730");
      sphereGrad.addColorStop(1, "#050a18");

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, planetR, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Clip 3D wireframe latitude/longitude meridians inside sphere
      ctx.clip();

      // Longitude meridians
      const meridianCount = 8;
      ctx.strokeStyle = "rgba(130, 180, 248, 0.18)";
      ctx.lineWidth = 0.85;
      for (let m = 0; m < meridianCount; m++) {
        const lon = (m / meridianCount) * Math.PI;
        ctx.beginPath();
        let penDown = false;
        for (let s = 0; s <= 40; s++) {
          const lat = (s / 40) * Math.PI * 2;
          const x = planetR * Math.sin(lat) * Math.cos(lon);
          const y = planetR * Math.cos(lat);
          const z = planetR * Math.sin(lat) * Math.sin(lon);
          const [rx, ry, rz] = rotatePoint(x, y, z, rotX, rotY);
          if (rz < -planetR * 0.15) {
            penDown = false;
            continue;
          }
          const scale = fov / (fov + rz);
          const sx = cx + rx * scale;
          const sy = cy + ry * scale;
          if (!penDown) {
            ctx.moveTo(sx, sy);
            penDown = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        }
        ctx.stroke();
      }

      // Latitude rings
      const latitudes = [-0.55, -0.2, 0.2, 0.55];
      for (const latNorm of latitudes) {
        const y = planetR * latNorm;
        const ringR = Math.sqrt(Math.max(0, planetR * planetR - y * y));
        ctx.beginPath();
        let penDown = false;
        for (let s = 0; s <= 44; s++) {
          const a = (s / 44) * Math.PI * 2;
          const x = ringR * Math.cos(a);
          const z = ringR * Math.sin(a);
          const [rx, ry, rz] = rotatePoint(x, y, z, rotX, rotY);
          if (rz < -planetR * 0.15) {
            penDown = false;
            continue;
          }
          const scale = fov / (fov + rz);
          const sx = cx + rx * scale;
          const sy = cy + ry * scale;
          if (!penDown) {
            ctx.moveTo(sx, sy);
            penDown = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        }
        ctx.stroke();
      }
      ctx.restore();

      // Fresnel sapphire rim highlight
      ctx.beginPath();
      ctx.arc(cx, cy, planetR, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(130, 180, 248, 0.5)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    };

    const drawNode = (node: ProjectedNode) => {
      const isHov = hoveredId === node.skill.id;
      const r = isHov ? node.radius * 1.18 : node.radius;

      ctx.save();
      ctx.globalAlpha = isHov ? 1 : node.opacity;

      // Subtle glow ring on hover
      if (isHov) {
        const g = ctx.createRadialGradient(
          node.sx,
          node.sy,
          r * 0.5,
          node.sx,
          node.sy,
          r * 1.8,
        );
        g.addColorStop(0, "rgba(130, 180, 248, 0.45)");
        g.addColorStop(1, "rgba(130, 180, 248, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, r * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Circular dark glass medallion
      ctx.beginPath();
      ctx.arc(node.sx, node.sy, r, 0, Math.PI * 2);
      ctx.fillStyle = isHov
        ? "rgba(27, 54, 93, 0.96)"
        : "rgba(11, 16, 29, 0.88)";
      ctx.fill();
      ctx.strokeStyle = isHov
        ? "rgba(180, 214, 255, 0.92)"
        : "rgba(130, 180, 248, 0.42)";
      ctx.lineWidth = isHov ? 1.6 : 1.1;
      ctx.stroke();

      // Draw brand icon or mono fallback
      const img = imageMap.get(node.skill.id);
      if (img && img.complete && img.naturalWidth > 0) {
        const iconSize = r * 1.12;
        ctx.drawImage(
          img,
          node.sx - iconSize / 2,
          node.sy - iconSize / 2,
          iconSize,
          iconSize,
        );
      } else {
        ctx.fillStyle = "#cfe3ff";
        ctx.font = `600 ${Math.max(9, Math.round(r * 0.52))}px ui-monospace, SFMono-Regular, monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.skill.shortCode, node.sx, node.sy + 0.5);
      }

      ctx.restore();
    };

    let rafId = 0;
    let prevNow = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - prevNow) * 0.001, 0.05);
      prevNow = now;

      if (isVisible && !document.hidden) {
        if (!reducedMotion) {
          const slowFactor = hoveredId ? 0.22 : 1.0;
          orbitTime += dt * slowFactor;

          if (!dragging) {
            rotY += velY + dt * 0.14 * slowFactor;
            rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
            const decay = Math.pow(0.92, dt * 60);
            velX *= decay;
            velY *= decay;
          }
        }

        ctx.clearRect(0, 0, width, height);

        const cx = width / 2;
        const cy = height / 2;
        const minDim = Math.min(width, height);
        const baseR = minDim * 0.33;
        const planetR = minDim * 0.22;
        const fov = minDim * 1.65;

        // Project all orbiting skill nodes
        const nodes: ProjectedNode[] = skills.map((skill) => {
          const ring = RINGS[skill.ringIndex];
          const angle = skill.baseAngle + orbitTime * ring.speed;
          const r = baseR * ring.radiusScale;
          const [tx, ty, tz] = applyRingTilt(
            Math.cos(angle) * r,
            0,
            Math.sin(angle) * r,
            ring.tiltX,
            ring.tiltZ,
          );
          const [rx, ry, rz] = rotatePoint(tx, ty, tz, rotX, rotY);
          const scale = fov / (fov + rz);
          const sx = cx + rx * scale;
          const sy = cy + ry * scale;
          const maxR = baseR * 1.25;
          const depthNorm = Math.max(
            0,
            Math.min(1, (rz + maxR) / (2 * maxR)),
          );
          return {
            skill,
            sx,
            sy,
            z: rz,
            radius: (21 + 9 * depthNorm) * (minDim < 400 ? 0.85 : 1),
            opacity: 0.34 + 0.66 * depthNorm,
          };
        });

        // Sort back-to-front by Z
        nodes.sort((a, b) => a.z - b.z);
        projectedNodes = nodes;

        // 1) Back-hemisphere orbit rings
        RINGS.forEach((ring) => drawRingHalf(cx, cy, baseR, fov, ring, false));

        // 2) Back-hemisphere skill medallions
        for (const node of nodes) {
          if (node.z < 0) drawNode(node);
        }

        // 3) Central 3D glowing sapphire planet
        drawPlanetCore(cx, cy, planetR, fov);

        // 4) Front-hemisphere orbit rings
        RINGS.forEach((ring) => drawRingHalf(cx, cy, baseR, fov, ring, true));

        // 5) Front-hemisphere skill medallions
        for (const node of nodes) {
          if (node.z >= 0) drawNode(node);
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointercancel", handlePointerUp);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [skills]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto h-[360px] w-full max-w-[1080px] select-none sm:h-[580px] lg:h-[700px]"
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D skill orbit globe"
        className={`h-full w-full touch-pan-y ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      />

      {/* Floating Hover Tooltip */}
      {hovered && (
        <div
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full rounded-[10px] border border-[#82b4f8]/35 bg-[#0a1020]/95 px-3 py-1.5 text-center shadow-[0_10px_24px_rgba(0,0,0,0.65)] backdrop-blur-md"
          style={{ left: hovered.x, top: hovered.y }}
        >
          <div className="whitespace-nowrap text-[13px] font-semibold text-white">
            {hovered.name}
          </div>
          <div className="font-mono-meta whitespace-nowrap text-[10px] uppercase tracking-[0.1em] text-[#82b4f8]">
            {hovered.category}
          </div>
        </div>
      )}

      {/* Subtle Interactive Hint */}
      <div className="font-mono-meta pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] uppercase tracking-[0.14em] text-white/35">
        Drag to rotate · Hover icons to inspect
      </div>
    </div>
  );
}
