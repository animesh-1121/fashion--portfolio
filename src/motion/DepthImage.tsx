import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, reducedMotion, refreshSoon } from "./gsap";
import { whenRevealed } from "./gate";
import { lenisRef } from "./SmoothScroll";

/*
 * DepthImage — a photo rendered through a small WebGL shader.
 *  · Perspective depth: on hover the image shifts by its own luminance, so lighter areas
 *    move more than shadows and the picture gains a sense of depth.
 *  · Lens: a soft glass-like bulge follows the pointer.
 *  · Edge glitch: fast scrolling tears the image into RGB-split slices.
 * Falls back to a plain <img> without WebGL or when reduced motion is on.
 */

const VERT = `
attribute vec2 p;
varying vec2 vUv;
void main() { vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uImg;
uniform vec2 uMouse;
uniform float uHover;
uniform float uVel;
uniform float uTime;
uniform float uZoom;
uniform float uDim;

float hash(float n) { return fract(sin(n) * 43758.5453123); }

vec2 cover(vec2 uv) {
  float rs = uRes.x / uRes.y;
  float ri = uImg.x / uImg.y;
  vec2 s = rs < ri ? vec2(rs / ri, 1.0) : vec2(1.0, ri / rs);
  return (uv - 0.5) * s + 0.5;
}

void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  vec2 c = (uv - 0.5) / uZoom + 0.5;

  // Lens bulge around the pointer
  vec2 d = c - uMouse;
  float dist = length(d * vec2(uRes.x / uRes.y, 1.0));
  float lens = smoothstep(0.38, 0.0, dist) * uHover;
  c -= d * lens * 0.09;

  // Depth parallax from luminance
  float depth = dot(texture2D(uTex, cover(c)).rgb, vec3(0.299, 0.587, 0.114));
  vec2 par = (uMouse - 0.5) * (0.012 + depth * 0.03) * uHover;

  // Scroll-velocity glitch slices
  float v = clamp(abs(uVel), 0.0, 1.0);
  float band = floor(c.y * 22.0) + floor(uTime * 14.0) * 7.0;
  float g = step(0.82, hash(band)) * v;
  c.x += (hash(band + 1.7) - 0.5) * 0.09 * g;

  vec2 f = cover(c - par);
  float edge = length(vUv - 0.5) * 1.4;
  vec2 ca = vec2(0.003 + v * 0.028 + lens * 0.008, 0.0) * (0.4 + edge);
  vec3 col = vec3(texture2D(uTex, f + ca).r, texture2D(uTex, f).g, texture2D(uTex, f - ca).b);

  col *= mix(1.0, smoothstep(1.15, 0.25, edge), 0.4);
  col *= uDim;
  gl_FragColor = vec4(col, 1.0);
}`;

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** Overall brightness multiplier (e.g. 0.7 under text). */
  dim?: number;
  immediate?: boolean;
  delay?: number;
  eager?: boolean;
  /** Skip the clip-path entrance (e.g. when a parent animates it). */
  noReveal?: boolean;
};

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  return s;
}

export function DepthImage({ src, alt, className = "", dim = 1, immediate, delay = 0, eager, noReveal }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const [gl, setGl] = useState(false);
  const zoom = useRef({ v: noReveal ? 1 : 1.25 });

  // Entrance: clip-path wipe plus the shader zoom settling.
  useEffect(() => {
    if (reducedMotion() || noReveal) {
      zoom.current.v = 1;
      return;
    }
    const f = frame.current!;
    const img = f.querySelector("img");
    gsap.set(f, { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(img, { scale: 1.25 });
    const play = () => {
      gsap.to(f, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", delay });
      gsap.to(zoom.current, { v: 1, duration: 2.2, ease: "expo.out", delay: delay + 0.15 });
      gsap.to(img, { scale: 1, duration: 2.2, ease: "expo.out", delay: delay + 0.15 });
    };
    let st: ScrollTrigger | undefined;
    const off = whenRevealed(() => {
      if (immediate) play();
      else st = ScrollTrigger.create({ trigger: wrap.current, start: "top 90%", once: true, onEnter: play });
    });
    return () => { off(); st?.kill(); gsap.killTweensOf([f, img, zoom.current]); };
  }, [src, immediate, delay, noReveal]);

  // WebGL setup and render loop.
  useEffect(() => {
    if (reducedMotion()) return;
    // A fresh canvas per mount: a context lost on unmount can never be reused.
    const cv = document.createElement("canvas");
    cv.setAttribute("aria-hidden", "true");
    cv.className = "absolute inset-0 w-full h-full opacity-0 transition-opacity duration-500";
    holder.current!.appendChild(cv);
    const ctx = cv.getContext("webgl", { premultipliedAlpha: false, antialias: false });
    if (!ctx) { cv.remove(); return; }
    const g = ctx;
    let disposed = false;
    let raf = 0;
    let visible = false;
    const state = { mx: 0.5, my: 0.5, tx: 0.5, ty: 0.5, hover: 0, th: 0, vel: 0 };

    let prog: WebGLProgram;
    try {
      prog = g.createProgram()!;
      g.attachShader(prog, compile(g, g.VERTEX_SHADER, VERT));
      g.attachShader(prog, compile(g, g.FRAGMENT_SHADER, FRAG));
      g.linkProgram(prog);
      g.useProgram(prog);
    } catch {
      return;
    }
    const buf = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, buf);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
    const loc = g.getAttribLocation(prog, "p");
    g.enableVertexAttribArray(loc);
    g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
    const U = (n: string) => g.getUniformLocation(prog, n);
    const u = { res: U("uRes"), img: U("uImg"), mouse: U("uMouse"), hover: U("uHover"), vel: U("uVel"), time: U("uTime"), zoom: U("uZoom"), dim: U("uDim") };

    const tex = g.createTexture();
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.decoding = "async";
    image.onload = () => {
      if (disposed) return;
      g.bindTexture(g.TEXTURE_2D, tex);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
      try {
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, image);
      } catch {
        return; // tainted (no CORS): keep the plain <img>
      }
      g.uniform2f(u.img, image.naturalWidth, image.naturalHeight);
      resize();
      draw(performance.now());
      cv.style.opacity = "1";
      setGl(true);
    };
    image.src = src;

    const resize = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      g.viewport(0, 0, cv.width, cv.height);
      g.uniform2f(u.res, cv.width, cv.height);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(cv);

    const draw = (t: number) => {
      state.mx += (state.tx - state.mx) * 0.08;
      state.my += (state.ty - state.my) * 0.08;
      state.hover += (state.th - state.hover) * 0.06;
      const target = Math.min(1, Math.abs(lenisRef.current?.velocity ?? 0) / 45);
      state.vel += (target - state.vel) * 0.15;
      g.uniform2f(u.mouse, state.mx, state.my);
      g.uniform1f(u.hover, state.hover);
      g.uniform1f(u.vel, state.vel);
      g.uniform1f(u.time, t / 1000);
      g.uniform1f(u.zoom, zoom.current.v);
      g.uniform1f(u.dim, dim);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    };
    const loop = (t: number) => {
      if (disposed || !visible) return;
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(cv);

    const el = wrap.current!;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      state.tx = (e.clientX - r.left) / r.width;
      state.ty = (e.clientY - r.top) / r.height;
    };
    const enter = () => (state.th = 1);
    const leave = () => { state.th = 0; state.tx = 0.5; state.ty = 0.5; };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      g.getExtension("WEBGL_lose_context")?.loseContext();
      cv.remove();
      setGl(false);
    };
  }, [src, dim]);

  return (
    <div ref={wrap} className={`relative overflow-hidden ${className}`}>
      <div ref={frame} className="absolute inset-0 overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={refreshSoon}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
          style={{ opacity: gl ? 0 : 1, filter: dim < 1 ? `brightness(${dim})` : undefined }}
        />
        <div ref={holder} className="absolute inset-0" />
      </div>
    </div>
  );
}
