# WebGL Refraction Shaders, Three.js & Cursor Rules Guide

> **Skill Module**: `liquid-glass / webgl-refraction-and-shaders`  
> **Source**: WebGL Shaders, Three.js, Cursor Directory (`cursor.directory`)  

This module covers **WebGL GLSL Chromatic Aberration Refraction Shaders**, **Three.js Liquid Canvas**, and **Cursor AI `.cursorrules`** guidelines for generating production glassmorphism.

---

## 🧪 1. WebGL GLSL Chromatic Aberration Glass Shader

This fragment shader simulates light refracting through thick curved glass with RGB chromatic aberration splits.

### GLSL Fragment Shader (`glassRefraction.frag`)
```glsl
uniform sampler2D u_backgroundTexture;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

varying vec2 v_uv;

void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    vec2 mouseOffset = (u_mouse / u_resolution) - st;
    
    // Lens distortion displacement
    float dist = length(mouseOffset);
    float distortion = sin(dist * 10.0 - u_time * 2.0) * 0.02;
    
    // Chromatic Aberration Split (R, G, B channel offsets)
    vec2 redUV = st + vec2(distortion * 1.05, 0.0);
    vec2 greenUV = st + vec2(distortion, 0.0);
    vec2 blueUV = st + vec2(distortion * 0.95, 0.0);
    
    float r = texture2D(u_backgroundTexture, redUV).r;
    float g = texture2D(u_backgroundTexture, greenUV).g;
    float b = texture2D(u_backgroundTexture, blueUV).b;
    
    // Specular Highlight Blend
    float specular = smoothstep(0.4, 0.0, dist) * 0.25;
    
    gl_FragColor = vec4(r + specular, g + specular, b + specular, 1.0);
}
```

---

## 🌊 2. Three.js Liquid Glass Canvas Component (`ThreeGlassCanvas.tsx`)

```tsx
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export const ThreeGlassCanvas = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // Geometry & Basic Glass Material
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.15,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let frameId: number;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full pointer-events-none -z-10" />;
};
```

---

## 📜 3. Cursor Directory System Prompts (`.cursorrules`)

Add these system prompt rules to your project's `.cursorrules` or `.env` to enforce AI glassmorphism coding standards:

```markdown
# Glassmorphism & WebGL Component System Prompt Rules

When building or modifying UI components, enforce the following Glassmorphism & Visual Effect guidelines:

1. **Backdrop Filter Rules**:
   - Always pair `backdrop-filter: blur(...)` with `saturate(180%)` to maintain vivid color contrast behind glass surfaces.
   - Use `border: 1px solid rgba(255, 255, 255, 0.18)` for clear edge definition.

2. **Specular Top Highlight**:
   - Every glass card MUST contain a top specular highlight layer (`bg-gradient-to-b from-white/20 via-white/5 to-transparent`).

3. **GPU Acceleration**:
   - Always animate transforms using `transform3d(x, y, 0)`, `rotateX`, and `rotateY` via `motion/react` or Framer Motion.
   - Avoid animating `width`, `height`, or layout properties directly.

4. **Mobile & Reduced Motion Compliance**:
   - Include `@supports not (backdrop-filter: blur(1px))` CSS fallbacks for legacy mobile devices.
   - Always honor `prefers-reduced-motion` using `useReducedMotion()`.
```
