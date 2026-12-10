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
import {
  PauseIcon,
  PlayIcon,
  ArrowDownIcon,
  CubeIcon,
  ArrowClockwiseIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { chapters } from "@/lib/content";
import { ButtonLink } from "./ui";
import type { SceneState } from "./enterprise-scene";
import { IntroCinematic } from "./intro-cinematic";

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
  const state = useRef<SceneState>({
    phase: 3,
    pointerX: 0,
    pointerY: 0,
    orbit: 0,
    idleTime: 0,
  });
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(-1);
  const [paused, setPaused] = useState(false);
  const [introPlaying, setIntroPlaying] = useState(false);
  const [compact, setCompact] = useState(false);
  const [mobileStage, setMobileStage] = useState(3);
  useEffect(() => {
    const media = matchMedia("(max-width: 767px)");
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const onFilm = (event: Event) => {
      const playing = Boolean((event as CustomEvent<boolean>).detail);
      setIntroPlaying(playing);
      if (playing) setReady(false);
    };
    window.addEventListener("prime-axis:intro", onFilm);
    return () => window.removeEventListener("prime-axis:intro", onFilm);
  }, []);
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
    if (
      !enabled ||
      !ready ||
      (!compact && paused) ||
      introPlaying ||
      !root.current
    )
      return;
    if (compact) {
      const tween = gsap.to(state.current, {
        phase: mobileStage,
        duration: 0.65,
        ease: "power2.inOut",
        onUpdate: () => window.dispatchEvent(new Event("prime-axis:render")),
      });
      return () => {
        tween.kill();
      };
    }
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
  }, [enabled, ready, paused, introPlaying, compact, mobileStage]);

  return (
    <div
      className={`story-wrap ${!enabled ? "static-story" : ""}`}
      data-motion-paused={paused}
      ref={root}
    >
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
            <IntroCinematic />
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
            {enabled && !introPlaying && (
              <div className="canvas-layer" aria-hidden="true">
                <SceneBoundary onFailure={fail}>
                  <EnterpriseScene
                    state={state}
                    paused={paused}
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
          {enabled && !introPlaying && (
            <div
              className="scene-view-controls"
              aria-label="3D viewing controls"
            >
              <button
                aria-label="Rotate model left"
                onClick={() => {
                  state.current.orbit -= Math.PI / 5;
                  window.dispatchEvent(new Event("prime-axis:render"));
                }}
              >
                <ArrowCounterClockwiseIcon size={17} />
              </button>
              <span>EXPLORE IN 3D</span>
              {compact && (
                <button
                  aria-label={paused ? "Resume motion" : "Pause motion"}
                  aria-pressed={paused}
                  onClick={() => setPaused(!paused)}
                >
                  {paused ? <PlayIcon size={16} /> : <PauseIcon size={16} />}
                </button>
              )}
              <button
                aria-label="Rotate model right"
                onClick={() => {
                  state.current.orbit += Math.PI / 5;
                  window.dispatchEvent(new Event("prime-axis:render"));
                }}
              >
                <ArrowClockwiseIcon size={17} />
              </button>
            </div>
          )}
          <div className="scene-bottomline">
            <span>
              {active < 0
                ? "CLARITY AT EVERY STAGE"
                : chapters[active].detail.toUpperCase()}
            </span>
            {enabled && !compact && (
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
        <section className="mobile-journey" aria-label="How we work">
          <div
            className="journey-tabs"
            role="tablist"
            aria-label="Business journey stages"
          >
            {["Idea", "Plan", "Capital", "Growth"].map((label, index) => (
              <button
                key={label}
                id={`journey-tab-${index}`}
                role="tab"
                aria-selected={mobileStage === index}
                aria-controls="journey-panel"
                tabIndex={mobileStage === index ? 0 : -1}
                onClick={() => setMobileStage(index)}
                onKeyDown={(event) => {
                  if (
                    ["ArrowLeft", "ArrowRight", "Home", "End"].includes(
                      event.key,
                    )
                  ) {
                    event.preventDefault();
                    const next =
                      event.key === "Home"
                        ? 0
                        : event.key === "End"
                          ? 3
                          : (index + (event.key === "ArrowRight" ? 1 : 3)) % 4;
                    setMobileStage(next);
                    document.getElementById(`journey-tab-${next}`)?.focus();
                  }
                }}
              >
                <span>0{index + 1}</span>
                {label}
              </button>
            ))}
          </div>
          <div
            id="journey-panel"
            className="journey-panel"
            role="tabpanel"
            aria-labelledby={`journey-tab-${mobileStage}`}
            tabIndex={0}
          >
            <h2>{chapters[mobileStage].title}</h2>
            <p>{chapters[mobileStage].text}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
