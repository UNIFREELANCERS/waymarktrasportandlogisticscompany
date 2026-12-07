"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const DRIVER_FRAMES = 19;
const JUMP_DISTANCE = 180;
const LANDING_X: Record<string, number> = {
  about: 0.83,
  services: 0.2,
  fleet: 0.82,
  industries: 0.19,
  why: 0.82,
  process: 0.19,
  metrics: 0.82,
  cta: 0.19,
  contact: 0.82,
};

type Transition = {
  start: number;
  end: number;
  fromX: number;
  toX: number;
};

function poseAt(progress: number) {
  return Math.round(gsap.utils.clamp(0, 1, progress) * (DRIVER_FRAMES - 1));
}

export function DriverTransitionSystem() {
  const driverRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const driver = driverRef.current;
    const main = document.querySelector("main");
    const hero = main?.querySelector<HTMLElement>("[data-driver-story='hero']");
    if (!driver || !main || !hero) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = driver.getContext("2d");
    if (!context) return;

    const motionOff = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const poseImages: HTMLImageElement[] = [];
    let activePose = DRIVER_FRAMES - 1;
    let transitions: Transition[] = [];
    let lastScrollAt = 0;
    let scrollStopTimer = 0;
    let pointerFollowing = false;
    const pointerXTo = gsap.quickTo(driver, "x", {
      duration: motionOff ? 0 : 0.22,
      ease: "power2.out",
    });
    const pointerYTo = gsap.quickTo(driver, "y", {
      duration: motionOff ? 0 : 0.22,
      ease: "power2.out",
    });

    const drawPose = (pose: number) => {
      activePose = gsap.utils.clamp(0, DRIVER_FRAMES - 1, pose);
      const requestedImage = poseImages[activePose];
      const image = requestedImage?.complete && requestedImage.naturalWidth
        ? requestedImage
        : poseImages.find((candidate) => candidate.complete && candidate.naturalWidth);
      if (!image) return;

      const width = driver.clientWidth;
      const height = driver.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const canvasWidth = Math.round(width * ratio);
      const canvasHeight = Math.round(height * ratio);
      if (driver.width !== canvasWidth || driver.height !== canvasHeight) {
        driver.width = canvasWidth;
        driver.height = canvasHeight;
      }
      const scale = Math.min(canvasWidth / image.naturalWidth, canvasHeight / image.naturalHeight);
      const imageWidth = image.naturalWidth * scale;
      const imageHeight = image.naturalHeight * scale;
      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.drawImage(
        image,
        (canvasWidth - imageWidth) / 2,
        (canvasHeight - imageHeight) / 2,
        imageWidth,
        imageHeight,
      );
    };

    for (let index = 0; index < DRIVER_FRAMES; index += 1) {
      const image = new Image();
      image.onload = () => {
        if (index === activePose || !poseImages[activePose]?.complete) drawPose(activePose);
      };
      image.src = `/driver/driver-${String(index + 1).padStart(2, "0")}.webp`;
      poseImages[index] = image;
    }

    const measureTransitions = () => {
      const viewportHeight = window.innerHeight;
      const scrollY = window.scrollY;
      const pageEnd = Math.max(0, document.documentElement.scrollHeight - viewportHeight);
      const stops = Array.from(main.querySelectorAll<HTMLElement>("[data-driver-stop]")).map((stop) => ({
        id: stop.dataset.driverStop || "",
        top: stop.getBoundingClientRect().top + scrollY,
      }));

      transitions = stops.map((stop, index) => {
        const next = stops[index + 1];
        const startOffset = index === 0 ? 0.12 : 0.25;
        const start = stop.top - viewportHeight * startOffset;
        const end = next
          ? next.top - viewportHeight * 0.25
          : pageEnd - viewportHeight * 0.28;
        return {
          start: Math.max(0, start),
          end: Math.max(start + 1, end),
          fromX: index === 0 ? 0.62 : LANDING_X[stop.id] ?? 0.5,
          toX: next ? LANDING_X[next.id] ?? 0.5 : 0.5,
        };
      });
    };

    const hideDriver = () => {
      gsap.set(driver, { autoAlpha: 0 });
    };

    const setScrollPosition = (position: gsap.TweenVars) => {
      gsap.set(driver, { x: 0, y: 0, ...position });
    };

    const updateDriver = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      if (hero.dataset.storyComplete !== "true") {
        hideDriver();
        return;
      }

      if (pointerFollowing) {
        const standingPose = DRIVER_FRAMES - 1;
        if (driver.dataset.pose !== String(standingPose)) {
          drawPose(standingPose);
          driver.dataset.pose = String(standingPose);
        }
        gsap.set(driver, { autoAlpha: 1, rotation: 0, scale: 0.78 });
        return;
      }

      const pageEnd = Math.max(0, document.documentElement.scrollHeight - viewportHeight);
      if (motionOff) {
        if (scrollY < (transitions[0]?.start ?? 0)) {
          hideDriver();
          return;
        }
        const standingPose = DRIVER_FRAMES - 1;
        if (driver.dataset.pose !== String(standingPose)) {
          drawPose(standingPose);
          driver.dataset.pose = String(standingPose);
        }
        setScrollPosition({
          autoAlpha: 1,
          left: "88%",
          top: "82%",
          xPercent: -50,
          yPercent: -50,
          rotation: 0,
          scale: 0.8,
        });
        return;
      }

      if (scrollY >= pageEnd - viewportHeight * 0.65 && pageEnd > 0) {
        const progress = gsap.utils.clamp(
          0,
          1,
          (scrollY - (pageEnd - viewportHeight * 0.65)) / (viewportHeight * 0.65),
        );
        const standingPose = DRIVER_FRAMES - 1;
        if (driver.dataset.pose !== String(standingPose)) {
          drawPose(standingPose);
          driver.dataset.pose = String(standingPose);
        }
        setScrollPosition({
          autoAlpha: 1,
          left: "50%",
          top: "76%",
          xPercent: -50,
          yPercent: -50,
          rotation: 0,
          scale: 0.9 + progress * 1.05,
        });
        return;
      }

      const transition = transitions.find((item) => scrollY >= item.start && scrollY <= item.end);
      if (transition) {
        const progress = gsap.utils.clamp(
          0,
          1,
          (scrollY - transition.start) / Math.max(1, transition.end - transition.start),
        );
        const moving = performance.now() - lastScrollAt < 140;
        const phase = ((scrollY - transition.start) / JUMP_DISTANCE) % 1;
        const arc = moving ? Math.sin(phase * Math.PI) : 0;
        const pose = moving ? poseAt(phase) : DRIVER_FRAMES - 1;
        if (driver.dataset.pose !== String(pose)) {
          drawPose(pose);
          driver.dataset.pose = String(pose);
        }
        setScrollPosition({
          autoAlpha: 1,
          left: `${(transition.fromX + (transition.toX - transition.fromX) * progress) * 100}%`,
          top: `${(0.78 - arc * 0.23) * 100}%`,
          xPercent: -50,
          yPercent: -50,
          rotation: moving ? Math.sin(phase * Math.PI) * 7 : 0,
          scale: moving ? 0.78 + arc * 0.1 : 0.78,
        });
        return;
      }

      const lastComplete = transitions.filter((item) => scrollY > item.end).at(-1);
      if (!lastComplete) {
        hideDriver();
        return;
      }
      const standingPose = DRIVER_FRAMES - 1;
      if (driver.dataset.pose !== String(standingPose)) {
        drawPose(standingPose);
        driver.dataset.pose = String(standingPose);
      }
      setScrollPosition({
        autoAlpha: 1,
        left: `${lastComplete.toX * 100}%`,
        top: "78%",
        xPercent: -50,
        yPercent: -50,
        rotation: 0,
        scale: 0.78,
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      if (
        event.pointerType === "touch" ||
        hero.dataset.storyComplete !== "true" ||
        !transitions.length ||
        window.scrollY < transitions[0].start ||
        performance.now() - lastScrollAt < 160
      ) return;

      const width = driver.clientWidth;
      const height = driver.clientHeight;
      if (!width || !height) return;
      const pageEnd = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const targetX = gsap.utils.clamp(width / 2, window.innerWidth - width / 2, event.clientX);
      const targetY = gsap.utils.clamp(height * 0.88, window.innerHeight - height * 0.12, event.clientY);
      if (!motionOff && pageEnd > 0 && window.scrollY >= pageEnd - window.innerHeight * 0.65) return;

      if (!pointerFollowing) {
        pointerFollowing = true;
        const standingPose = DRIVER_FRAMES - 1;
        const bounds = driver.getBoundingClientRect();
        if (driver.dataset.pose !== String(standingPose)) {
          drawPose(standingPose);
          driver.dataset.pose = String(standingPose);
        }
        gsap.set(driver, {
          autoAlpha: 1,
          left: 0,
          top: 0,
          x: bounds.left + bounds.width / 2,
          y: bounds.bottom,
          xPercent: -50,
          yPercent: -100,
          rotation: 0,
          scale: 0.78,
        });
      }

      pointerXTo(targetX);
      pointerYTo(targetY);
    };

    const refresh = () => {
      measureTransitions();
      updateDriver();
    };

    const trigger = ScrollTrigger.create({
      trigger: main,
      start: "top top",
      end: () => ScrollTrigger.maxScroll(window),
      onUpdate: refresh,
      onRefresh: refresh,
    });
    const resizeObserver = new ResizeObserver(() => {
      pointerFollowing = false;
      gsap.set(driver, { x: 0, y: 0 });
      drawPose(activePose);
      ScrollTrigger.refresh();
    });
    resizeObserver.observe(main);
    window.addEventListener("load", refresh, { once: true });

    const onScroll = () => {
      if (pointerFollowing) {
        pointerFollowing = false;
        gsap.set(driver, { x: 0, y: 0 });
        pointerXTo(0);
        pointerYTo(0);
      }
      lastScrollAt = performance.now();
      refresh();
      window.clearTimeout(scrollStopTimer);
      scrollStopTimer = window.setTimeout(updateDriver, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    refresh();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("load", refresh);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.clearTimeout(scrollStopTimer);
      trigger.kill();
      gsap.killTweensOf(driver);
      poseImages.forEach((image) => { image.onload = null; });
    };
  }, []);

  return <canvas ref={driverRef} className="global-driver" aria-hidden="true" />;
}
