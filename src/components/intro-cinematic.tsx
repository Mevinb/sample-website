"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { BrandLogo } from "./brand-logo";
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
  ArrowDownIcon,
  PlayIcon,
  PauseIcon,
  XIcon,
} from "@phosphor-icons/react";
import type { FilmState } from "./cinematic-scene";

const CinematicScene = dynamic(() => import("./cinematic-scene"), {
  ssr: false,
});
export const INTRO_KEY = "prime-axis:intro-seen";
const DURATION = 11.2;
class FilmBoundary extends Component<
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

export function IntroCinematic() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const state = useRef<FilmState>({ time: 0, idleTime: 0 });
  const scroller = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const replaying = useRef(false);
  const [open, setOpen] = useState(false);
  const [available, setAvailable] = useState(false);
  const [ready, setReady] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);

  const finish = useCallback(() => {
    timeline.current?.kill();
    setOpen(false);
    setReady(false);

    dialog.current?.close();
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* The film still closes when storage is disabled. */
    }
    window.dispatchEvent(
      new CustomEvent("prime-axis:intro", { detail: false }),
    );
    requestAnimationFrame(() => {
      if (replaying.current) trigger.current?.focus({ preventScroll: true });
      else {
        const heading = document.querySelector<HTMLElement>(".hero-content h1");
        heading?.setAttribute("tabindex", "-1");
        heading?.focus({ preventScroll: true });
      }
    });
  }, []);
  const failed = useCallback(() => {
    setAvailable(false);
    finish();
  }, [finish]);
  const loaded = useCallback(() => setReady(true), []);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2");
    if (!gl) return;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    setAvailable(true);
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {
      /* Optional preference only. */
    }
    if (!seen && !location.hash) setOpen(true);
    const reduce = () => {
      if (media.matches) {
        setAvailable(false);
        finish();
      }
    };
    media.addEventListener("change", reduce);
    return () => media.removeEventListener("change", reduce);
  }, [finish]);

  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    element?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("prime-axis:intro", { detail: true }));
    // Never leave visitors trapped behind a renderer that cannot initialize.
    const watchdog = window.setTimeout(() => {
      if (!timeline.current) finish();
    }, 12000);
    return () => {
      clearTimeout(watchdog);
      document.body.style.overflow = previousOverflow;
      element?.close();
    };
  }, [open, finish]);

  useEffect(() => {
    if (!open || !ready || !dialog.current) return;
    state.current.time = 0;
    const element = dialog.current;
    const captions = element.querySelectorAll(".film-caption");
    const reveal = element.querySelector(".film-brand-reveal");
    const welcome = element.querySelector(".film-welcome");
    const bars = element.querySelectorAll(".film-letterbox");
    const openingScale = window.matchMedia("(max-width: 767px)").matches
      ? 0.5
      : 1;
    gsap.registerPlugin(ScrollTrigger);
    const film = gsap.timeline({
      scrollTrigger: {
        trigger: rail.current,
        scroller: scroller.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
        invalidateOnRefresh: true,
      },
    });
    timeline.current = film;
    // This is a usable landing screen at zero scroll, including before WebGL loads.
    gsap.set(welcome, { autoAlpha: 1 });
    film
      .set(captions, { autoAlpha: 0, y: 18 })
      .set(reveal, { autoAlpha: 0, y: 18 })
      .set(element.querySelector(".film-enter"), { autoAlpha: 0, y: 10 }, 0)
      .to(
        state.current,
        {
          time: DURATION,
          duration: DURATION,
          ease: "none",
          onUpdate: () => {
            if (progress.current)
              progress.current.style.transform = `scaleX(${state.current.time / DURATION})`;
            window.dispatchEvent(new Event("prime-axis:film-frame"));
          },
        },
        0,
      )
      .to(
        welcome,
        { autoAlpha: 0, duration: 0.6 * openingScale },
        1.7 * openingScale,
      )
      .to(captions[0], { autoAlpha: 1, y: 0, duration: 0.65 }, 3.25)
      .to(captions[0], { autoAlpha: 0, y: -12, duration: 0.5 }, 5.7)
      .to(captions[1], { autoAlpha: 1, y: 0, duration: 0.65 }, 6.2)
      .to(captions[1], { autoAlpha: 0, y: -12, duration: 0.5 }, 8.2)
      .to(reveal, { autoAlpha: 1, y: 0, duration: 0.85 }, 8.6)
      .to(bars, { scaleY: 0, duration: 1, ease: "power2.inOut" }, 8.9)
      .to(
        element.querySelector(".film-enter"),
        { autoAlpha: 1, y: 0, duration: 0.6 },
        9.6,
      );
    ScrollTrigger.refresh();
    return () => {
      film.scrollTrigger?.kill();
      film.kill();
      timeline.current = null;
    };
  }, [open, ready, finish]);

  function replay() {
    replaying.current = true;
    setMotionPaused(false);
    state.current.idleTime = 0;
    state.current.time = 0;
    setReady(false);
    setOpen(true);
  }
  return (
    <>
      {available && (
        <button className="intro-replay" ref={trigger} onClick={replay}>
          <span>
            <PlayIcon size={13} weight="fill" />
          </span>
          Explore the 3D intro <small>SCROLL TO EXPLORE</small>
        </button>
      )}
      <dialog
        ref={dialog}
        className="cinematic-overlay"
        data-motion-paused={motionPaused}
        aria-label="Prime Axis introductory film"
        onCancel={(event) => {
          event.preventDefault();
          finish();
        }}
        onClose={() => {
          if (open) finish();
        }}
      >
        {open && (
          <div
            className="film-scroll-container"
            ref={scroller}
            tabIndex={0}
            role="region"
            aria-label="Scroll to explore the introduction"
          >
            <div className="film-scroll-rail" ref={rail}>
              <div className="film-stage">
                <div className="film-scene" aria-hidden="true">
                  <FilmBoundary onFailure={failed}>
                    <CinematicScene
                      state={state}
                      paused={motionPaused}
                      onReady={loaded}
                      onFailure={failed}
                    />
                  </FilmBoundary>
                </div>
                <div className="film-vignette" aria-hidden="true" />
                <div
                  className="film-letterbox letterbox-top"
                  aria-hidden="true"
                />
                <div
                  className="film-letterbox letterbox-bottom"
                  aria-hidden="true"
                />
                <div className="film-top">
                  <span className="film-wordmark">
                    <BrandLogo light />
                  </span>
                  <div className="film-controls">
                    <button
                      className="film-motion-toggle"
                      aria-label={
                        motionPaused
                          ? "Resume ambient animation"
                          : "Pause ambient animation"
                      }
                      aria-pressed={motionPaused}
                      onClick={() => setMotionPaused(!motionPaused)}
                    >
                      {motionPaused ? (
                        <PlayIcon size={16} />
                      ) : (
                        <PauseIcon size={16} />
                      )}
                      <span>
                        {motionPaused ? "Resume motion" : "Pause motion"}
                      </span>
                    </button>
                    <button className="film-skip" onClick={finish} autoFocus>
                      Skip intro
                      <XIcon size={15} />
                    </button>
                  </div>
                </div>
                {!ready && (
                  <div className="film-loading" role="status">
                    <span />
                    Loading 3D scene
                  </div>
                )}
                <section
                  className="film-welcome"
                  aria-labelledby="intro-heading"
                >
                  <p className="film-service-label">
                    BUSINESS CONSULTANCY · KOCHI
                  </p>
                  <h2 id="intro-heading">
                    Your business ambition.
                    <br />
                    <span>A clear way forward.</span>
                  </h2>
                  <p className="film-service-copy">
                    Business loans, project reports, setup support and
                    entrepreneurship training. Prime Axis helps you plan, build
                    and grow.
                  </p>
                  <div className="film-welcome-actions">
                    <Link
                      href="/consulting"
                      onClick={finish}
                      className="film-primary-action"
                    >
                      Explore Services
                    </Link>
                    <Link
                      href="/contact"
                      onClick={finish}
                      className="film-secondary-action"
                    >
                      Book a Consultation
                    </Link>
                  </div>
                  <button
                    className="film-explore-story"
                    onClick={() =>
                      scroller.current?.scrollTo({
                        top:
                          (scroller.current.scrollHeight -
                            scroller.current.clientHeight) *
                          0.35,
                        behavior: "smooth",
                      })
                    }
                  >
                    <ArrowDownIcon size={19} />
                    <span>
                      Or scroll to discover our approach
                      <small>Move down to advance. Move up to go back.</small>
                    </span>
                  </button>
                </section>
                <div className="film-captions" aria-hidden="true">
                  <div className="film-caption">
                    <span>THE PERSPECTIVE</span>
                    <p>
                      Bring the pieces
                      <br />
                      <em>into focus.</em>
                    </p>
                  </div>
                  <div className="film-caption">
                    <span>THE WAY FORWARD</span>
                    <p>
                      Build with clarity.
                      <br />
                      <em>Grow with confidence.</em>
                    </p>
                  </div>
                </div>
                <div className="film-brand-reveal" aria-hidden="true">
                  <span>STRATEGY. CAPITAL. GROWTH.</span>
                  <p>PRIME AXIS</p>
                  <small>S O L U T I O N S</small>
                </div>
                <div className="film-scroll-hint">
                  <ArrowDownIcon size={18} />
                  <span>
                    Scroll down to continue
                    <span className="touch-instruction">
                      {" "}
                      · Swipe up on mobile
                    </span>
                  </span>
                </div>
                <button className="film-enter" onClick={finish}>
                  Enter the website
                </button>
                <p className="sr-only">
                  Scroll down or use Page Down to advance, and scroll up to
                  reverse. A three-dimensional Prime Axis monogram assembles
                  among orbiting rings and business documents. Every ambition
                  deserves direction. Build with clarity. Grow with confidence.
                </p>
                <div className="film-bottom">
                  <span>EMPOWERING EFFICIENCY. DRIVING INNOVATION.</span>
                  <span>EDAPPALLY, KOCHI</span>
                </div>
                <div className="film-progress" aria-hidden="true">
                  <div ref={progress} />
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
