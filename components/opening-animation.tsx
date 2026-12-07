"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const LOGO_SRC = "/waymark-global-logistics-logo.png";

export function OpeningAnimation() {
  const [visible, setVisible] = useState(true);
  const upperPanelRef = useRef<HTMLDivElement>(null);
  const lowerPanelRef = useRef<HTMLDivElement>(null);
  const upperLogoRef = useRef<HTMLDivElement>(null);
  const lowerLogoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const upperPanel = upperPanelRef.current;
    const lowerPanel = lowerPanelRef.current;
    const upperLogo = upperLogoRef.current;
    const lowerLogo = lowerLogoRef.current;
    if (!upperPanel || !lowerPanel || !upperLogo || !lowerLogo) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    const preventScroll = (event: Event) => event.preventDefault();
    const preventScrollKeys = (event: KeyboardEvent) => {
      if ([" ", "ArrowDown", "ArrowUp", "End", "Home", "PageDown", "PageUp"].includes(event.key)) {
        event.preventDefault();
      }
    };

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", preventScrollKeys, true);

    let heroFrameReady = false;
    let readinessTimeout = 0;
    let timeline: gsap.core.Timeline | undefined;
    const continueWhenFrameReady = (failed = false) => {
      if (heroFrameReady) return;
      heroFrameReady = true;
      window.clearTimeout(readinessTimeout);
      if (failed) {
        console.error("The first truck animation frame could not be loaded.");
      }
      if (timeline?.paused()) timeline.play();
    };

    const releaseScroll = () => {
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventScrollKeys, true);
    };

    timeline = gsap.timeline({
      onComplete: () => {
        releaseScroll();
        setVisible(false);
      },
    });

    timeline
      .fromTo(
        [upperLogo, lowerLogo],
        { autoAlpha: 0, scale: 0.96 },
        { autoAlpha: 1, scale: 1, duration: 0.42, ease: "power2.out" },
        0.05,
      )
      .addPause(0.88, () => {
        if (heroFrameReady) timeline?.play();
      })
      .to(
        upperPanel,
        { yPercent: -100, duration: 1.12, ease: "power3.inOut" },
        0.88,
      )
      .to(
        lowerPanel,
        { yPercent: 100, duration: 1.12, ease: "power3.inOut" },
        0.88,
      )
      .to(
        upperLogo,
        { y: () => -window.innerHeight / 2, duration: 1.12, ease: "power3.inOut" },
        0.88,
      )
      .to(
        lowerLogo,
        { y: () => window.innerHeight / 2, duration: 1.12, ease: "power3.inOut" },
        0.88,
      );

    const heroFrame = new window.Image();
    heroFrame.onload = () => continueWhenFrameReady();
    heroFrame.onerror = () => continueWhenFrameReady(true);
    readinessTimeout = window.setTimeout(() => continueWhenFrameReady(true), 3000);
    heroFrame.src = "/frames/ezgif-frame-001.jpg";
    if (heroFrame.complete) {
      continueWhenFrameReady(!heroFrame.naturalWidth);
    }

    return () => {
      timeline?.kill();
      window.clearTimeout(readinessTimeout);
      heroFrame.onload = null;
      heroFrame.onerror = null;
      releaseScroll();
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="opening-animation" aria-hidden="true">
      <div className="opening-animation-panel opening-animation-panel-upper" ref={upperPanelRef} />
      <div className="opening-animation-panel opening-animation-panel-lower" ref={lowerPanelRef} />
      <div className="opening-logo-frame">
        <div className="opening-logo-slice opening-logo-slice-upper" ref={upperLogoRef}>
          <Image
            src={LOGO_SRC}
            alt=""
            fill
            sizes="(max-width: 760px) 84vw, min(74vw, 680px)"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="opening-logo-slice opening-logo-slice-lower" ref={lowerLogoRef}>
          <Image
            src={LOGO_SRC}
            alt=""
            fill
            sizes="(max-width: 760px) 84vw, min(74vw, 680px)"
            loading="eager"
          />
        </div>
      </div>
    </div>
  );
}
