"use client";

import { useEffect, useRef } from "react";
import { createScene, sceneState, type SceneLayout } from "./scene";
import { CUBE_SIZE, createLattice, projectLattice } from "./referenceLattice";
import { gpuLabReviewStage } from "@/data/hero-variant";
import styles from "./GPUKernelLab.module.css";

const description = "Illustrative GPU execution: a transparent three-dimensional lattice with illuminated cell planes and four parallel data paths. This is not live benchmark telemetry.";
const still = createLattice(true);
const stillLayout = { width: 1000, height: 500, contentLeft: 80, contentWidth: 840, compact: true };
const stillPoints = Array.from({ length: still.vertices.length / 7 }, (_, index) => {
  const p = projectLattice(still.vertices[index * 7], still.vertices[index * 7 + 1], still.vertices[index * 7 + 2], stillLayout, 0, still.vertices[index * 7 + 3], still.vertices.slice(index * 7 + 4, index * 7 + 7));
  return { x: +p.x.toFixed(3), y: +p.y.toFixed(3) };
});
const stillPaths = Array.from({ length: still.edges.length / 2 }, (_, index) => {
  const a = stillPoints[still.edges[index * 2]], b = stillPoints[still.edges[index * 2 + 1]];
  return `M${a.x},${a.y}L${b.x},${b.y}`;
}).join(" ");
const stillCubePaths = Array.from({ length: (still.edges.length-still.gridEdgeCount)/2 }, (_, i) => {
  const edge=still.gridEdgeCount+i*2, a=stillPoints[still.edges[edge]], b=stillPoints[still.edges[edge+1]];
  return `M${a.x},${a.y}L${b.x},${b.y}`;
}).join(" ");
const stillFaces = Array.from({ length: still.faces.length / 42 }, (_, i) => {
  const kind=still.faces[i*42+3], anchor=still.faces.slice(i*42+4,i*42+7);
  const cameraV=(-.08+.06*(.76/.13))/.27;
  const visible=kind!==3||Math.abs(anchor[1]-cameraV)>=CUBE_SIZE/2;
  const points=[0,7,14,35].map(offset=>{const start=i*42+offset;const p=projectLattice(still.faces[start],still.faces[start+1],still.faces[start+2],stillLayout,0,kind,anchor);return `${p.x.toFixed(3)},${p.y.toFixed(3)}`;}).join(" ");
  return {points,kind,visible};
});

export default function HeroGPUEnvironment() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const fallback = useRef<SVGSVGElement>(null);
  const shield = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const surface = canvas.current;
    const hero = surface?.parentElement;
    if (!surface || !hero) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const mobile = matchMedia("(max-width: 760px)");
    const layers = [surface, fallback.current, shield.current];
    const stats = hero.querySelector(".credibility");
    const instrument = hero.querySelector("[data-gpu-instrument]");
    const initialBounds = hero.getBoundingClientRect();
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let visible = initialBounds.bottom > 0 && initialBounds.top < window.innerHeight;
    let lost = false;
    let frame = 0;
    let lastFrame: number | undefined;
    let lastPaint = -Infinity;
    let time = 0;
    let scene: ReturnType<typeof createScene> | undefined;
    let layout: SceneLayout | undefined;
    let pixelRatio = 0;
    let needsResize = true;
    let needsDraw = true;

    const updateLayout = () => {
      const bounds = hero.getBoundingClientRect();
      const statsTop = stats?.getBoundingClientRect().top ?? bounds.bottom;
      const card = mobile.matches ? instrument?.getBoundingClientRect() : undefined;
      const next: SceneLayout = card
        ? {
            width: card.width,
            height: card.height,
            contentLeft: -card.width * .045,
            contentWidth: card.width,
            compact: true,
            instrument: true,
          }
        : {
            width: document.documentElement.clientWidth,
            height: Math.max(1, statsTop - bounds.top),
            contentLeft: bounds.left,
            contentWidth: bounds.width,
            compact: bounds.width < 600,
          };
      const left = card ? card.left - bounds.left : -bounds.left;
      const top = card ? card.top - bounds.top : 0;
      for (const layer of layers) {
        if (!layer) continue;
        layer.style.left = `${left}px`;
        layer.style.top = `${top}px`;
      }
      if (
        layout?.width === next.width &&
        layout.height === next.height &&
        layout.contentLeft === next.contentLeft &&
        layout.contentWidth === next.contentWidth &&
        layout.instrument === next.instrument &&
        pixelRatio === window.devicePixelRatio
      ) return;

      layout = next;
      pixelRatio = window.devicePixelRatio;
      fallback.current?.setAttribute("viewBox", card ? "0 32 1000 550" : "0 0 1000 500");
      fallback.current?.setAttribute("preserveAspectRatio", card ? "none" : "xMidYMid meet");
      for (const layer of layers) {
        if (!layer) continue;
        layer.style.height = `${next.height}px`;
        layer.style.width = `${next.width}px`;
        layer.style.setProperty("--scene-right", `${bounds.right}px`);
      }
      if (scene && !lost) scene.resize(next);
      needsDraw = true;
    };

    const shouldAnimate = () =>
      visible && !document.hidden && !motion.matches && gpuLabReviewStage !== "geometry";

    function scheduleFrame() {
      if (frame) return;
      if (needsResize || (!lost && scene && (needsDraw || shouldAnimate()))) {
        frame = requestAnimationFrame(renderFrame);
      }
    }

    function renderFrame(now: number) {
      frame = 0;
      if (needsResize) {
        needsResize = false;
        updateLayout();
      }
      if (scene === undefined && layout) {
        scene = createScene(surface!);
        scene?.resize(layout);
      }
      if (!scene || lost) return;

      const playing = shouldAnimate();
      if (playing && lastFrame !== undefined) {
        time += Math.min((now - lastFrame) / 1000, .1);
      }
      lastFrame = playing ? now : undefined;
      if (needsDraw || (playing && now - lastPaint >= 32)) {
        needsDraw = false;
        lastPaint = now;
        pointer.x += (target.x - pointer.x) * .07;
        pointer.y += (target.y - pointer.y) * .07;
        const t = motion.matches || gpuLabReviewStage === "geometry" ? 0 : time;
        const state = sceneState(t);
        scene.draw(t, pointer, gpuLabReviewStage === "integrated");
        hero!.style.setProperty("--completion", String(motion.matches ? 0 : state.completion));
        hero!.dataset.phase = String(state.t < 1 ? 0 : state.t < 3.8 ? 1 : state.t < 5.1 ? 2 : state.t < 6.5 ? 3 : 4);
        // Keep the static scene visible until WebGL has drawn its first frame.
        if (!hero!.dataset.gpuReady) hero!.dataset.gpuReady = "true";
      }
      scheduleFrame();
    }
    function sync() {
      if (!shouldAnimate()) lastFrame = undefined;
      scheduleFrame();
    }
    function move(e: PointerEvent) {
      if (!fine.matches || motion.matches || e.pointerType !== "mouse") return;
      const b = hero!.getBoundingClientRect();
      target.x = (e.clientX - b.left) / b.width * 2 - 1;
      target.y = (e.clientY - b.top) / b.height * 2 - 1;
    }
    function leave() { target.x = target.y = 0; }
    function preference() {
      leave();
      pointer.x = pointer.y = 0;
      lastFrame = undefined;
      needsDraw = true;
      sync();
    }
    function contextLost(e: Event) {
      e.preventDefault(); lost = true; cancelAnimationFrame(frame);
      frame = 0;
      delete hero!.dataset.gpuReady; hero!.style.setProperty("--completion", "0");
    }
    const sizes = new ResizeObserver(() => {
      needsResize = true;
      scheduleFrame();
    });
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    sizes.observe(hero);
    if (instrument) sizes.observe(instrument);
    observer.observe(hero);
    scheduleFrame();
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", preference); fine.addEventListener("change", preference);
    hero.addEventListener("pointermove", move, { passive: true }); hero.addEventListener("pointerleave", leave);
    surface.addEventListener("webglcontextlost", contextLost);
    return () => {
      cancelAnimationFrame(frame); sizes.disconnect(); observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", preference); fine.removeEventListener("change", preference);
      hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave);
      surface.removeEventListener("webglcontextlost", contextLost);
      scene?.dispose(); delete hero.dataset.gpuReady; hero.style.removeProperty("--completion");
    };
  }, []);
  return <>
    <svg ref={fallback} className={`gpu-execution-fabric ${styles.environment} ${styles.surfaceFallback}`} viewBox="0 0 1000 500" role="img" aria-label={description}>
      <g fill="none" stroke="#8b9fbe" strokeWidth=".8" opacity=".35"><path d={stillPaths}/></g>
      <g fill="var(--link)" opacity=".4">{stillPoints.slice(0,still.basePointCount).map((p,index)=><circle key={index} cx={p.x} cy={p.y} r="1"/>)}</g>
      <g>{stillFaces.filter(face=>face.visible).map((face,i)=><polygon key={i} points={face.points} fill={face.kind===2?"var(--link)":face.kind===3?"#a1c2ed":"#7091c2"} fillOpacity={face.kind===2?.9:face.kind===3?.78:.58}/>)}</g>
      <g fill="none" stroke="var(--action)" strokeWidth=".8" opacity=".55"><path d={stillCubePaths}/></g>
      <g fill="var(--action)" opacity=".6">{stillPoints.slice(still.basePointCount).map((p,index)=><circle key={index} cx={p.x} cy={p.y} r="1"/>)}</g>
    </svg>
    <canvas ref={canvas} className={`gpu-execution-fabric ${styles.environment}`} aria-hidden="true"/>
    <div ref={shield} className={`gpu-execution-fabric ${styles.readability}`} aria-hidden="true"/>
  </>;
}
