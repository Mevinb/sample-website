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
import { ArrowDownIcon, CubeIcon } from "@phosphor-icons/react";
import { chapters } from "@/lib/content";
import { ButtonLink } from "./ui";
import type { SceneState } from "./enterprise-scene";

const EnterpriseScene = dynamic(() => import("./enterprise-scene"), {
  ssr: false,
});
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

export function EnterpriseStory() {
  const root = useRef<HTMLDivElement>(null);
  const state = useRef<SceneState>({ phase: 3, pointerX: 0, pointerY: 0 });
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(-1);
  const [paused, setPaused] = useState(false);
  const fail = useCallback(() => {
    setEnabled(false);
    setReady(false);
  }, []);
  const loaded = useCallback(() => setReady(true), []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    function check() {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("webgl2");
      setEnabled(!media.matches && Boolean(context));
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    }
    check();
    media.addEventListener("change", check);
    return () => media.removeEventListener("change", check);
  }, []);

  useEffect(() => {
    if (!enabled || !ready || paused || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
        },
        onUpdate: () => window.dispatchEvent(new Event("prime-axis:render")),
      });
      timeline
        .to(state.current, { phase: 0, duration: 0.7, ease: "none" })
        .to(state.current, { phase: 1, duration: 1, ease: "none" })
        .to(state.current, { phase: 2, duration: 1, ease: "none" })
        .to(state.current, { phase: 3, duration: 1, ease: "none" });
      chapters.forEach((_, index) =>
        ScrollTrigger.create({
          trigger: `#chapter-${index}`,
          start: "top 65%",
          end: "bottom 65%",
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
          onLeaveBack: () => {
            if (index === 0) setActive(-1);
          },
        }),
      );
    }, root);
    return () => context.revert();
  }, [enabled, ready, paused]);

  return (
    <div className={`story-wrap ${!enabled ? "static-story" : ""}`} ref={root}>
      <div className="story-grid container">
        <div className="story-copy">
          <section className="hero-content">
            <p className="eyebrow">
              <span />
              STRATEGIC BUSINESS CONSULTANCY
            </p>
            <h1>
              Ambition,
              <br />
              with a <span className="gold-text">way forward.</span>
            </h1>
            <p className="hero-description">
              Turning ambition into bankable, scalable enterprises. Expert
              advisory. Practical education. A clear path to your next chapter.
            </p>
            <div className="hero-actions">
              <ButtonLink href="/consulting">Explore Consulting</ButtonLink>
              <ButtonLink secondary href="/academy">
                Business Academy
              </ButtonLink>
            </div>
            <a className="scroll-cue" href="#chapter-0">
              <span>
                <ArrowDownIcon size={17} />
              </span>
              Discover how we build clarity
            </a>
          </section>
          {chapters.map((chapter, i) => (
            <section
              className={`story-chapter ${active === i ? "active" : ""}`}
              id={`chapter-${i}`}
              key={chapter.label}
            >
              <div className="chapter-step">
                <span>{String(i + 1).padStart(2, "0")}</span>
                {chapter.label}
              </div>
              <h2>{chapter.title}</h2>
              <p>{chapter.text}</p>
              <span className="chapter-detail">{chapter.detail}</span>
            </section>
          ))}
        </div>
        <div className="scene-sticky">
          <div className="scene-topline">
            <span>YOUR AMBITION. OUR PERSPECTIVE.</span>
            <CubeIcon size={18} weight="light" />
          </div>
          <div
            className="scene-frame"
            onPointerMove={(e) => {
              if (!enabled || paused || e.pointerType !== "mouse") return;
              const rect = e.currentTarget.getBoundingClientRect();
              state.current.pointerX =
                ((e.clientX - rect.left) / rect.width - 0.5) * 2;
              state.current.pointerY =
                ((e.clientY - rect.top) / rect.height - 0.5) * 2;
              window.dispatchEvent(new Event("prime-axis:render"));
            }}
            onPointerLeave={() => {
              state.current.pointerX = 0;
              state.current.pointerY = 0;
              window.dispatchEvent(new Event("prime-axis:render"));
            }}
          >
            <div className="scene-orbit orbit-one" />
            <div className="scene-orbit orbit-two" />
            <div
              className={`scene-poster ${ready && enabled ? "is-hidden" : ""}`}
            >
              <Image
                src="/images/scene-poster.webp"
                alt="A sculptural business plan with ascending navy and gold columns, representing structured business growth"
                fill
                sizes="(max-width: 767px) 100vw, 55vw"
                priority
              />
            </div>
            {enabled && (
              <div className="canvas-layer" aria-hidden="true">
                <SceneBoundary onFailure={fail}>
                  <EnterpriseScene
                    state={state}
                    onReady={loaded}
                    onFailure={fail}
                  />
                </SceneBoundary>
              </div>
            )}
            <span className="scene-label label-strategy">Strategy</span>
            <span className="scene-label label-capital">Capital</span>
            <span className="scene-label label-growth">Growth</span>
          </div>
          <div className="scene-bottomline">
            <span>
              {active < 0
                ? "CLARITY AT EVERY STAGE"
                : chapters[active].detail.toUpperCase()}
            </span>
            {enabled && (
              <button
                className="text-button"
                onClick={() => setPaused(!paused)}
              >
                {paused ? "Resume motion" : "Pause motion"}
              </button>
            )}
          </div>
          <a className="skip-story" href="#expertise">
            Skip animation
          </a>
        </div>
      </div>
    </div>
  );
}
