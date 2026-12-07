"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FRAME_COUNT = 78;

export function TruckHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const introPanelRef = useRef<HTMLDivElement>(null);
  const introCopyRef = useRef<HTMLDivElement>(null);
  const journeyCopyRef = useRef<HTMLDivElement>(null);
  const driverExitCopyRef = useRef<HTMLDivElement>(null);
  const valuesCopyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    const copy = copyRef.current;
    const shade = shadeRef.current;
    const introPanel = introPanelRef.current;
    const introCopy = introCopyRef.current;
    const journeyCopy = journeyCopyRef.current;
    const driverExitCopy = driverExitCopyRef.current;
    const valuesCopy = valuesCopyRef.current;
    const introStoryItems = introCopy?.querySelectorAll(
      ".story-photo-caption, .container-intro-main h2, .container-intro-main > p:not(.eyebrow), .container-intro-main .text-link",
    );
    if (
      !section ||
      !canvas ||
      !context ||
      !copy ||
      !shade ||
      !introPanel ||
      !introCopy ||
      !journeyCopy ||
      !driverExitCopy ||
      !valuesCopy ||
      !introStoryItems
    ) return;

    gsap.registerPlugin(ScrollTrigger);
    let disposed = false;
    const motionOff = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const sampledFrameCount = mobile ? 40 : FRAME_COUNT;
    const indices = Array.from({ length: sampledFrameCount }, (_, index) =>
      Math.round((index / (sampledFrameCount - 1)) * (FRAME_COUNT - 1)),
    );
    const positionAtFrame = (sourceFrame: number) => {
      const position = indices.findIndex((sourceIndex) => sourceIndex >= sourceFrame);
      return position < 0 ? indices.length - 1 : position;
    };
    const frames: HTMLImageElement[] = [];
    const playhead = { frame: 0 };
    let story: gsap.core.Timeline | undefined;
    let intro: gsap.core.Tween | undefined;
    section.dataset.storyComplete = "false";

    const draw = (frameNumber: number) => {
      if (disposed || !canvas || !context) return;
      let frameIndex = Math.max(0, Math.min(indices.length - 1, Math.round(frameNumber)));
      while (frameIndex > 0 && !frames[frameIndex]?.complete) frameIndex -= 1;
      const image = frames[frameIndex];
      if (!image?.complete || !image.naturalWidth) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const pixelWidth = Math.round(width * ratio);
      const pixelHeight = Math.round(height * ratio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      const scale = Math.max(pixelWidth / image.naturalWidth, pixelHeight / image.naturalHeight);
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      context.fillStyle = "#f8f8f8";
      context.fillRect(0, 0, pixelWidth, pixelHeight);
      context.drawImage(
        image,
        (pixelWidth - drawWidth) / 2,
        (pixelHeight - drawHeight) / 2,
        drawWidth,
        drawHeight,
      );
    };

    const resizeObserver = new ResizeObserver(() => draw(playhead.frame));
    resizeObserver.observe(canvas);
    gsap.set(shade, { autoAlpha: 1 });
    gsap.set(introPanel, { xPercent: 105, autoAlpha: 0 });
    gsap.set(introCopy, { autoAlpha: 0, x: 20 });
    gsap.set(journeyCopy, { autoAlpha: 0, x: -18 });
    gsap.set(driverExitCopy, { autoAlpha: 0 });
    gsap.set(valuesCopy, { autoAlpha: 0, x: -18 });

    const buildScrollStory = () => {
      if (disposed || motionOff || story) return;
      gsap.set(shade, { autoAlpha: 1 });
      gsap.set(introPanel, { xPercent: 105, autoAlpha: 0 });
      gsap.set(introCopy, { autoAlpha: 0, x: 20 });
      gsap.set(journeyCopy, { autoAlpha: 0, x: -18 });
      gsap.set(driverExitCopy, { autoAlpha: 0 });
      gsap.set(valuesCopy, { autoAlpha: 0, x: -18 });
      playhead.frame = positionAtFrame(34);
      draw(playhead.frame);
      section.dataset.storyComplete = "false";
      story = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=350%",
          pin: true,
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            section.dataset.storyComplete = self.progress >= 0.985 ? "true" : "false";
          },
        },
      });

      story
        .to(copy, { autoAlpha: 0, y: -18, duration: 0.14 }, 0)
        .fromTo(
          introPanel,
          { xPercent: 105, autoAlpha: 0 },
          { xPercent: 0, autoAlpha: 1, duration: 0.35, ease: "power2.out" },
          0.05,
        )
        .fromTo(
          introCopy,
          { autoAlpha: 0, x: 18 },
          { autoAlpha: 1, x: 0, duration: 0.08, ease: "power2.out" },
          0.35,
        )
        .fromTo(
          introStoryItems,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.18, stagger: 0.14, ease: "power2.out" },
          0.45,
        )
        .to(introPanel, {
          xPercent: -105,
          autoAlpha: 0,
          duration: 0.35,
          ease: "power2.in",
        }, 1.3)
        .to(playhead, {
          frame: positionAtFrame(57),
          duration: 0.65,
          onUpdate: () => draw(playhead.frame),
        }, 1.55)
        .fromTo(
          journeyCopy,
          { autoAlpha: 0, x: -18 },
          { autoAlpha: 1, x: 0, duration: 0.18, ease: "power2.out" },
          1.72,
        )
        .fromTo(
          journeyCopy.querySelectorAll(".hero-journey-line"),
          { yPercent: 110, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.16, stagger: 0.1, ease: "power2.out" },
          1.76,
        )
        .fromTo(
          journeyCopy.querySelectorAll(".hero-journey-detail"),
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.14, stagger: 0.13, ease: "power2.out" },
          2.02,
        )
        .to(journeyCopy, { autoAlpha: 0, x: -12, duration: 0.12 }, 2.38)
        .to(playhead, {
          frame: indices.length - 1,
          duration: 0.72,
          onUpdate: () => draw(playhead.frame),
        }, 2.2);
      story
        .fromTo(
          driverExitCopy,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.1 },
          2.56,
        )
        .fromTo(
          driverExitCopy.querySelectorAll(".driver-exit-line"),
          { yPercent: 110, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.15, stagger: 0.12, ease: "power2.out" },
          2.58,
        )
        .to(driverExitCopy, { autoAlpha: 0, duration: 0.12 }, 3.12)
        .to(shade, { autoAlpha: 0, duration: 0.22 }, 3.12)
        .fromTo(
          valuesCopy,
          { autoAlpha: 0, x: -18 },
          { autoAlpha: 1, x: 0, duration: 0.14, ease: "power2.out" },
          3.28,
        )
        .fromTo(
          valuesCopy.querySelectorAll(".hero-value-line"),
          { yPercent: 110, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.18, stagger: 0.18, ease: "power2.out" },
          3.32,
        )
        .to(valuesCopy, { autoAlpha: 0, y: -12, duration: 0.18 }, 3.9);
    };

    frames[0] = new Image();
    frames[0].src = `/frames/ezgif-frame-${String(indices[0] + 1).padStart(3, "0")}.jpg`;
    frames[0].onload = () => {
      draw(0);
      if (motionOff) {
        playhead.frame = positionAtFrame(36);
        draw(playhead.frame);
        section.dataset.storyComplete = "true";
        return;
      }
      gsap.fromTo(
        copy.querySelectorAll(
          `.hero-intro-${mobile ? "mobile" : "desktop"} .hero-intro-line`,
        ),
        { yPercent: 115, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.58,
          stagger: 0.16,
          ease: "power3.out",
          delay: 0.12,
        },
      );
      gsap.fromTo(
        copy.querySelectorAll(".hero-kicker, .hero-summary, .hero-content .button"),
        { y: 14, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
          delay: 0.7,
        },
      );
      intro = gsap.to(playhead, {
        frame: positionAtFrame(34),
        duration: 2.6,
        ease: "none",
        onUpdate: () => draw(playhead.frame),
        onComplete: buildScrollStory,
      });
    };

    const loadFrame = (position: number) => {
      if (position === 0 || disposed) return;
      const image = new Image();
      frames[position] = image;
      image.onload = () => draw(playhead.frame);
      image.src = `/frames/ezgif-frame-${String(indices[position] + 1).padStart(3, "0")}.jpg`;
    };
    for (let index = 1; index < indices.length; index += 1) {
      window.setTimeout(() => loadFrame(index), index * 24);
    }

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      intro?.kill();
      story?.scrollTrigger?.kill();
      story?.kill();
      gsap.killTweensOf([
        copy,
        shade,
        introPanel,
        introCopy,
        journeyCopy,
        driverExitCopy,
        valuesCopy,
      ]);
      gsap.killTweensOf(playhead);
    };
  }, []);

  return (
    <section className="hero-section" id="top" ref={sectionRef} data-driver-story="hero" data-story-complete="false">
      <canvas className="hero-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="hero-shade" ref={shadeRef} />
      <div className="hero-content page-wrap" ref={copyRef}>
        <h1>
          <span className="hero-intro-desktop">
            <span className="hero-intro-line hero-intro-first-sentence">Efficient local distribution.</span>
            <span className="hero-intro-line">Cross-border road freight.</span>
            <span className="hero-intro-line"><em>You can count on us.</em></span>
          </span>
          <span className="hero-intro-mobile">
            <span className="hero-intro-line hero-intro-first-sentence">Efficient local distribution.</span>
            <span className="hero-intro-line">Cross-border</span>
            <span className="hero-intro-line">road freight.</span>
            <span className="hero-intro-line">You can</span>
            <span className="hero-intro-line">count on us.</span>
          </span>
        </h1>
        <p className="hero-summary">Road freight and logistics support<br />for business in motion.</p>
        <a className="button button-accent" href="#quote">Plan your next move <ArrowRight size={17} /></a>
      </div>
      <div className="hero-journey-copy" ref={journeyCopyRef} aria-hidden="true">
        <p className="hero-kicker"><span /> MADE TO MOVE</p>
        <h2><span className="hero-journey-line">Good journeys</span><span className="hero-journey-line">start with <em>good people.</em></span></h2>
        <p className="hero-journey-details">
          <span className="hero-journey-detail">Local deliveries, planned around your schedule.</span>
          <span className="hero-journey-detail">Cross-border road freight, coordinated with care.</span>
          <span className="hero-journey-detail">Clear updates from pickup through delivery.</span>
        </p>
      </div>
      <div className="driver-exit-copy" ref={driverExitCopyRef} aria-hidden="true">
        <p className="driver-exit-phrase driver-exit-left">
          <span className="driver-exit-line">24/7</span>
          <span className="driver-exit-line">support</span>
        </p>
        <p className="driver-exit-phrase driver-exit-right">
          <span className="driver-exit-line">for our</span>
          <span className="driver-exit-line">customers.</span>
        </p>
      </div>
      <div className="hero-values-copy" ref={valuesCopyRef} aria-hidden="true">
        <p className="eyebrow"><span /> WHAT GUIDES EVERY JOURNEY</p>
        <h2>
          <span className="hero-values-pair">
            <span className="hero-value-line">Reliability.</span>
            <span className="hero-value-line">Trust.</span>
          </span>
          <span className="hero-value-line hero-value-success">
            <span>Success is our</span>
            <em>core principle.</em>
          </span>
        </h2>
      </div>
      <div className="container-intro-panel" ref={introPanelRef}>
        <div className="container-intro-inner page-wrap" ref={introCopyRef}>
          <div className="story-photo-wrap">
            <img
              className="story-photo"
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1800&q=88"
              alt="Shipping containers moving through a working port"
              loading="eager"
            />
            <span className="story-photo-caption">CONNECTED TO WHAT MOVES THE WORLD</span>
          </div>
          <div className="container-intro-main">
            <p className="eyebrow"><span /> A STEADY HAND IN A MOVING WORLD</p>
            <h2>Care that carries<br /><em>business forward.</em></h2>
            <p>
              Waymark brings practical planning, attentive people and clear
              communication to every shipment.
            </p>
            <a className="text-link" href="#about">Meet your transport partner <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <span>DEPENDABLE BY DESIGN</span>
        <a href="#about"><ArrowDown size={16} /> Scroll to explore</a>
        <span>01 / 04 — THE JOURNEY</span>
      </div>
    </section>
  );
}
