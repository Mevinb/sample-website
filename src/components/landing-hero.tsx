"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PauseIcon, PlayIcon, CompassIcon } from "@phosphor-icons/react";
import { ButtonLink } from "./ui";
import type { HeroSceneState } from "./hero-compass-scene";

const HeroScene = dynamic(() => import("./hero-compass-scene"), { ssr: false });
class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function LandingHero() {
  const section = useRef<HTMLElement>(null);
  const state = useRef<HeroSceneState>({ idleTime: 0, phase: 0 });
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const loaded = useCallback(() => setReady(true), []);
  const failed = useCallback(() => {
    setEnabled(false);
    setReady(false);
  }, []);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const check = () => {
      if (preference.matches) {
        setEnabled(false);
        setReady(false);
        return;
      }
      const gl = document.createElement("canvas").getContext("webgl2");
      setEnabled(Boolean(gl));
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    };
    check();
    preference.addEventListener("change", check);
    return () => preference.removeEventListener("change", check);
  }, []);
  useEffect(() => {
    if (!enabled || !ready || paused || !section.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(state.current, {
        phase: 1,
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
        onUpdate: () =>
          window.dispatchEvent(new Event("prime-axis:hero-frame")),
      });
    }, section);
    return () => ctx.revert();
  }, [enabled, ready, paused]);
  return (
    <section className="landing-hero container" ref={section}>
      <div className="landing-copy">
        <p className="location-label">
          <span />
          Business consultancy in Kochi
        </p>
        <h1>
          Built for your
          <br />
          next big move.
        </h1>
        <p className="landing-description">
          Project finance, business setup and practical founder training. Expert
          support from your first plan to your next expansion.
        </p>
        <div className="landing-actions">
          <ButtonLink href="/contact">Book a Consultation</ButtonLink>
          <ButtonLink href="/consulting" secondary>
            Explore Services
          </ButtonLink>
        </div>
        <div className="hero-focus">
          <span className="hero-focus-line" />
          <p>
            Financial clarity.
            <br />
            <strong>Practical execution.</strong>
          </p>
          <p>
            For ambitious founders
            <br />
            and growing businesses.
          </p>
        </div>
      </div>
      <div className="hero-visual" data-motion-paused={paused}>
        <div className="hero-visual-top">
          <span>
            <CompassIcon size={16} />
            Your ambition. A sense of direction.
          </span>
          {enabled && (
            <button
              className="hero-motion-toggle"
              aria-label={paused ? "Resume animation" : "Pause animation"}
              aria-pressed={paused}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <PlayIcon size={16} /> : <PauseIcon size={16} />}
            </button>
          )}
        </div>
        <div
          className={`hero-scene-poster ${ready && enabled ? "is-hidden" : ""}`}
        >
          <Image
            src="/images/hero-compass.webp"
            alt="A silver and teal compass pointing forward, the symbol of Prime Axis Solutions"
            fill
            sizes="(max-width: 767px) 90vw, 45vw"
            priority
            unoptimized
          />
        </div>
        {enabled && (
          <div className="hero-canvas" aria-hidden="true">
            <SceneBoundary onFailure={failed}>
              <HeroScene
                state={state}
                paused={paused}
                onReady={loaded}
                onFailure={failed}
              />
            </SceneBoundary>
          </div>
        )}
        <div className="hero-visual-bottom">
          <span>Strategy. Capital. Growth.</span>
          <span>Prime Axis Solutions</span>
        </div>
      </div>
    </section>
  );
}
