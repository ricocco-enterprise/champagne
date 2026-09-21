"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import styles from "./bellhop-study.module.css";

const carePaths = [
  {
    number: "01",
    title: "Everyday care",
    copy: "Dental check-ups and ongoing care, considered around you.",
    href: "/treatments/dental-checkups-oral-cancer-screening",
  },
  {
    number: "02",
    title: "Restore",
    copy: "Explore carefully planned options for replacing and restoring teeth.",
    href: "/treatments",
  },
  {
    number: "03",
    title: "Transform",
    copy: "Cosmetic dentistry and smile options, with space to understand the choices.",
    href: "/treatments/cosmetic-dentistry",
  },
] as const;

export function BellhopStudy() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const paint = () => {
      frame = 0;
      if (reducedMotion.matches) {
        scroller.style.setProperty("--study-progress", "0");
        return;
      }

      const distance = Math.max(scroller.scrollHeight - scroller.clientHeight, 1);
      scroller.style.setProperty("--study-progress", String(scroller.scrollTop / distance));

      scroller.querySelectorAll<HTMLElement>("[data-scroll-scene]").forEach((scene) => {
        const rect = scene.getBoundingClientRect();
        const travel = rect.height + scroller.clientHeight;
        const progress = Math.min(1, Math.max(0, (scroller.clientHeight - rect.top) / travel));
        scene.style.setProperty("--scene-progress", String(progress));
      });
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    paint();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reducedMotion.addEventListener("change", paint);

    return () => {
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reducedMotion.removeEventListener("change", paint);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={scrollerRef} className={styles.study} data-bellhop-study>
      <header className={styles.header}>
        <Link className={styles.wordmark} href="/" aria-label="St Mary's House Dental Care home">
          <span className={styles.mark} aria-hidden="true">
            <i />
            <i />
          </span>
          <span>
            <b>St Mary&apos;s House</b>
            <small>Dental Care</small>
          </span>
        </Link>
        <span className={styles.previewLabel}>Scroll study · non-production concept</span>
        <Link className={styles.headerAction} href="/contact">
          Contact <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <main>
        <section className={styles.opening} data-scroll-scene>
          <div className={styles.openingCopy}>
            <p className={styles.eyebrow}>Private dentistry · Shoreham-by-Sea</p>
            <h1>
              Care that
              <span>moves with you.</span>
            </h1>
            <p className={styles.intro}>
              Carefully planned private dentistry, with time to understand your options and choose your next step.
            </p>
          </div>

          <div className={styles.motionStage} aria-hidden="true">
            <div className={styles.goldOrbit} />
            <div className={styles.magentaDisc}>
              <span>SMH</span>
            </div>
            <div className={styles.turquoiseArc} />
            <img src="/assets/champagne/icons/smile-curve.svg" alt="" />
          </div>

          <div className={styles.scrollCue} aria-hidden="true">
            <span>Scroll to explore</span>
            <i />
          </div>
        </section>

        <section className={styles.statement} data-scroll-scene>
          <div className={styles.statementSticky}>
            <p className={styles.sceneCount}>01 / A more considered rhythm</p>
            <h2>
              Dentistry can feel
              <span>clearer.</span>
            </h2>
            <div className={styles.statementTrack} aria-hidden="true">
              <span>Listen</span>
              <span>Understand</span>
              <span>Plan</span>
            </div>
            <p className={styles.statementCopy}>
              Begin with what matters to you. Explore the possibilities. Make decisions with the practice team—not in
              a rush.
            </p>
          </div>
        </section>

        <section className={styles.paths} data-scroll-scene>
          <div className={styles.pathsHeading}>
            <p className={styles.sceneCount}>02 / Find your way in</p>
            <h2>Three paths.<br />One thoughtful approach.</h2>
          </div>
          <div className={styles.cards}>
            {carePaths.map((path, index) => (
              <Link className={styles.card} href={path.href} key={path.number}>
                <div className={styles.cardTop}>
                  <span>{path.number}</span>
                  <span aria-hidden="true">↗</span>
                </div>
                <div className={styles.cardArt} aria-hidden="true" data-card={index + 1}>
                  <i />
                  <img src="/assets/champagne/icons/sparkle.svg" alt="" />
                </div>
                <div>
                  <h3>{path.title}</h3>
                  <p>{path.copy}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.place} data-scroll-scene>
          <div className={styles.placeSticky}>
            <div className={styles.placeImage} role="img" aria-label="Abstract turquoise waves from the St Mary's House visual identity" />
            <div className={styles.placeCopy}>
              <p className={styles.sceneCount}>03 / Close to home</p>
              <h2>A calm place to talk dentistry.</h2>
              <p>
                Private dental care in Shoreham-by-Sea, also welcoming patients from Brighton, Hove, Lancing,
                Portslade, Worthing and Southwick.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.close} data-scroll-scene>
          <p className={styles.eyebrow}>Your next step can be simple</p>
          <h2>Let&apos;s start with<br />a conversation.</h2>
          <div className={styles.closeActions}>
            <Link href="/contact">Arrange a consultation <span aria-hidden="true">↗</span></Link>
            <Link href="/treatments">Explore treatments <span aria-hidden="true">→</span></Link>
          </div>
          <div className={styles.closeMark} aria-hidden="true">SMH</div>
          <footer>
            <span>St Mary&apos;s House Dental Care</span>
            <span>Shoreham-by-Sea</span>
            <span>Disposable concept study · not a production page</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
