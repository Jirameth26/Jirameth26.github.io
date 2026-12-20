"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Refined Laocoon liquid-metal caustic ribbon shader with gentle mouse magnetic warp & local illumination
const FRAGMENT_SHADER = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform float u_scroll;
  uniform vec2 u_mouse;
  uniform float u_mouseActive;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 mPos = (u_mouse - 0.5) * vec2(aspect, 1.0);

    // Silky continuous Gaussian liquid-metal flow around cursor (zero velocity jitter)
    vec2 toMouse = p - mPos;
    float distSq = dot(toMouse, toMouse);
    float distMouse = sqrt(distSq);
    float influence = exp(-distSq * 4.2) * u_mouseActive;

    // Smooth radial displacement + very gentle continuous swirl
    float angle = influence * 0.28;
    float cs = cos(angle);
    float sn = sin(angle);
    vec2 swirled = mat2(cs, -sn, sn, cs) * toMouse;
    p = mPos + swirled * (1.0 - influence * 0.14);

    // Subtle global parallax + scroll drift
    p += (u_mouse - 0.5) * vec2(0.06, 0.045) * u_mouseActive;
    p.y -= u_scroll * 0.28;

    float t = u_time * 0.14;

    // Domain warp for organic liquid-metal flow
    vec2 q = vec2(
      fbm(p * 1.35 + vec2(t * 0.7, -t * 0.4)),
      fbm(p * 1.35 + vec2(-t * 0.5, t * 0.6) + vec2(4.2, 1.7))
    );

    vec2 r = p + (q - 0.5) * 0.72;

    // Two sweeping caustic ribbon contours
    float field1 = sin(r.x * 2.15 + r.y * 1.65 + t * 1.2) + 0.45 * cos(r.y * 2.4 - r.x * 1.2 - t * 0.9);
    float field2 = sin(r.x * 1.6 - r.y * 2.1 - t * 0.85 + 1.8) + 0.35 * sin((r.x + r.y) * 2.2 + t);

    float d1 = abs(field1);
    float d2 = abs(field2);

    // Dual volumetric falloff: razor specular core + wide soft bloom
    float core1 = exp(-d1 * 22.0);
    float glow1 = exp(-d1 * 3.6) * 0.52;

    float core2 = exp(-d2 * 24.0) * 0.72;
    float glow2 = exp(-d2 * 4.2) * 0.34;

    float totalCore = clamp(core1 + core2, 0.0, 1.35);
    float totalGlow = clamp(glow1 + glow2, 0.0, 1.2);

    // Scroll-interpolated Deep Navy -> Luminous Sapphire palette
    vec3 voidCol = vec3(0.016, 0.022, 0.038);
    vec3 midA = vec3(0.106, 0.212, 0.365);
    vec3 midB = vec3(0.118, 0.275, 0.545);
    vec3 midCol = mix(midA, midB, smoothstep(0.0, 1.0, u_scroll));

    vec3 coreA = vec3(0.54, 0.74, 0.97);
    vec3 coreB = vec3(0.75, 0.88, 1.0);
    vec3 coreCol = mix(coreA, coreB, smoothstep(0.0, 1.0, u_scroll));

    // Ambient ribbon strength dims smoothly below Hero; cursor softly illuminates nearby ribbons
    float heroPresence = 1.0 - smoothstep(0.05, 0.24, u_scroll);
    float localReveal = exp(-distSq * 3.6) * 0.34 * u_mouseActive;
    float ribbonStrength = mix(0.24, 0.82, heroPresence) + localReveal;

    vec3 col = voidCol;
    col += midCol * totalGlow * 0.78 * ribbonStrength;
    col += coreCol * totalCore * 0.36 * ribbonStrength;

    // Soft continuous cursor glow (zero flicker)
    float cursorHalo = exp(-distSq * 4.5) * 0.11 * u_mouseActive;
    col += mix(midCol, coreCol, 0.42) * cursorHalo;

    // Soft vignette + slightly darker left-side Hero pocket so typography pops cleanly
    float dist = length((uv - 0.5) * vec2(1.15, 1.05));
    float vig = smoothstep(1.08, 0.2, dist);
    col = mix(voidCol, col, 0.38 + 0.62 * vig);

    float textPocket = exp(-length((uv - vec2(0.28, 0.52)) * vec2(1.6, 1.35)) * 2.0) * heroPresence;
    col = mix(col, voidCol, textPocket * 0.38);

    float topGlow = exp(-length((uv - vec2(0.72, 0.78)) * vec2(1.3, 1.5)) * 2.0) * heroPresence;
    col += vec3(0.106, 0.212, 0.365) * topGlow * 0.42;

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  size: number;
  phase: number;
  alpha: number;
  tinted: boolean;
}

export default function LaocoonBackground() {
  const glCanvasRef = useRef<HTMLCanvasElement>(null);
  const sparkCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const glCanvas = glCanvasRef.current;
    const sparkCanvas = sparkCanvasRef.current;
    if (!glCanvas || !sparkCanvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let scrollProgress = 0;

    const targetMouse = { x: 0.5, y: 0.5 };
    const mouse = { x: 0.5, y: 0.5 };
    const pointerPx = { x: -9999, y: -9999, active: false };
    let targetMouseActive = 0;
    let mouseActive = 0;

    // --- 1) WebGL Liquid-Metal Shader Setup ---
    const gl = glCanvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });

    let uResolution: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uScroll: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;
    let uMouseActive: WebGLUniformLocation | null = null;

    if (gl) {
      const compile = (type: number, source: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

      if (vs && fs) {
        const program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.useProgram(program);
            const buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
              gl.STATIC_DRAW,
            );
            const posLoc = gl.getAttribLocation(program, "a_position");
            gl.enableVertexAttribArray(posLoc);
            gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

            uResolution = gl.getUniformLocation(program, "u_resolution");
            uTime = gl.getUniformLocation(program, "u_time");
            uScroll = gl.getUniformLocation(program, "u_scroll");
            uMouse = gl.getUniformLocation(program, "u_mouse");
            uMouseActive = gl.getUniformLocation(program, "u_mouseActive");
          }
        }
      }
    }

    // --- 2) Subtle Drifting Sparks (gently part around cursor, no lines) ---
    const ctx2d = sparkCanvas.getContext("2d");
    const sparkCount = width < 768 ? 30 : 54;
    const sparks: Spark[] = Array.from({ length: sparkCount }, () => {
      const bvx = (Math.random() - 0.5) * 0.14;
      const bvy = -(0.12 + Math.random() * 0.26);
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: bvx,
        vy: bvy,
        baseVx: bvx,
        baseVy: bvy,
        size: 0.75 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.2 + Math.random() * 0.45,
        tinted: Math.random() > 0.5,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      // Soft caustic ribbons look identical at 0.8x while cutting GPU fragment work ~60%
      const glDpr = Math.min(window.devicePixelRatio || 1, 0.8);
      glCanvas.width = Math.max(1, Math.floor(width * glDpr));
      glCanvas.height = Math.max(1, Math.floor(height * glDpr));
      if (gl) {
        gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      }

      const dpr2d = Math.min(window.devicePixelRatio || 1, 1.5);
      sparkCanvas.width = Math.floor(width * dpr2d);
      sparkCanvas.height = Math.floor(height * dpr2d);
      if (ctx2d) {
        ctx2d.setTransform(dpr2d, 0, 0, dpr2d, 0, 0);
      }
    };

    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress =
        maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetMouse.x = e.clientX / Math.max(width, 1);
      targetMouse.y = 1.0 - e.clientY / Math.max(height, 1);
      targetMouseActive = 1;
      pointerPx.x = e.clientX;
      pointerPx.y = e.clientY;
      pointerPx.active = true;
    };

    const handlePointerLeave = () => {
      targetMouseActive = 0;
      pointerPx.active = false;
    };

    resize();
    handleScroll();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave, {
      passive: true,
    });

    const startTime = performance.now();
    let prevNow = startTime;

    const renderFrame = (now: number) => {
      if (document.hidden) {
        prevNow = now;
        if (!reducedMotion) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
        return;
      }

      const dt = Math.min((now - prevNow) * 0.001, 0.05);
      prevNow = now;
      const elapsed = (now - startTime) * 0.001;

      // Frame-rate independent exponential smoothing (silky on 60Hz & 120Hz)
      const mouseLerp = 1 - Math.exp(-dt * 9.0);
      const activeLerp = 1 - Math.exp(-dt * 4.5);
      mouse.x += (targetMouse.x - mouse.x) * mouseLerp;
      mouse.y += (targetMouse.y - mouse.y) * mouseLerp;
      mouseActive += (targetMouseActive - mouseActive) * activeLerp;

      if (gl && uResolution && uTime && uScroll && uMouse && uMouseActive) {
        gl.uniform2f(uResolution, glCanvas.width, glCanvas.height);
        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uScroll, scrollProgress);
        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.uniform1f(uMouseActive, mouseActive);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      if (ctx2d) {
        ctx2d.clearRect(0, 0, width, height);
        const sparkDim = 1.0 - Math.min(scrollProgress * 3.2, 0.5);
        const interactRadius = 130;

        for (const s of sparks) {
          let proximityBoost = 0;

          if (!reducedMotion) {
            if (pointerPx.active) {
              const dx = s.x - pointerPx.x;
              const dy = s.y - pointerPx.y;
              const dist = Math.hypot(dx, dy);
              if (dist > 0.001 && dist < interactRadius) {
                proximityBoost = 1 - dist / interactRadius;
                const force = proximityBoost * 0.16;
                s.vx += (dx / dist) * force;
                s.vy += (dy / dist) * force;
              }
            }

            s.vx += (s.baseVx - s.vx) * 0.04;
            s.vy += (s.baseVy - s.vy) * 0.04;

            s.x += s.vx + Math.sin(elapsed * 0.7 + s.phase) * 0.09;
            s.y += s.vy;

            if (s.y < -12) {
              s.y = height + 12;
              s.x = Math.random() * width;
            }
            if (s.x < -12) s.x = width + 12;
            if (s.x > width + 12) s.x = -12;
          }

          const twinkle = Math.min(
            1,
            s.alpha *
              sparkDim *
              (0.65 + 0.35 * Math.sin(elapsed * 1.4 + s.phase)) +
              proximityBoost * 0.3,
          );
          const drawSize = s.size + proximityBoost * 0.5;

          ctx2d.beginPath();
          ctx2d.arc(s.x, s.y, drawSize, 0, Math.PI * 2);
          ctx2d.fillStyle =
            s.tinted || proximityBoost > 0.35
              ? `rgba(155, 200, 255, ${twinkle.toFixed(3)})`
              : `rgba(240, 246, 255, ${twinkle.toFixed(3)})`;
          ctx2d.fill();
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#04060b]"
    >
      {/* Layer 1: Refined Interactive Liquid-Metal Ribbons (WebGL Shader) */}
      <canvas ref={glCanvasRef} className="absolute inset-0 h-full w-full" />

      {/* Layer 2: Soft Drifting Sparks */}
      <canvas ref={sparkCanvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
