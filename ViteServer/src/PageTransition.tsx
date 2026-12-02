import { useBlocker, useRouterState, type ShouldBlockFn } from "@tanstack/react-router";
import { useCallback, useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/gsap";

type OutroBuilder = (onComplete: () => void, onInterrupt: () => void) => gsap.core.Tween;

type PendingNavigation = {
  cancel: () => void;
};

function RouteTransition({
  children,
  resolvedPath,
}: {
  children: ReactNode;
  resolvedPath: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const presentedPath = useRef(resolvedPath);
  const introTween = useRef<gsap.core.Tween | null>(null);
  const outroBuilder = useRef<OutroBuilder | null>(null);
  const setHidden = useRef<(() => void) | null>(null);
  const clearMotionStyles = useRef<(() => void) | null>(null);
  const pendingNavigation = useRef<PendingNavigation | null>(null);

  useGSAP(
    (_, contextSafe) => {
      if (!contextSafe) throw new Error("useGSAP did not provide contextSafe");

      const container = containerRef.current;
      if (!container) return;

      const clearStyles = contextSafe(() => {
        gsap.set(container, {
          clearProps: "opacity,visibility,transform,pointerEvents",
        });
      });
      clearMotionStyles.current = clearStyles;
      setHidden.current = contextSafe(() => {
        gsap.set(container, {
          autoAlpha: 0,
          y: -8,
          scale: 0.995,
          pointerEvents: "none",
        });
      });

      if (presentedPath.current !== resolvedPath) {
        const finishIntro = () => {
          presentedPath.current = resolvedPath;
          introTween.current = null;
          clearStyles();

          const activeElement = document.activeElement;
          if (!activeElement || activeElement === document.body || !activeElement.isConnected) {
            const heading = container.querySelector<HTMLElement>("h1");
            if (heading) {
              heading.tabIndex = -1;
              heading.focus({ preventScroll: true });
            }
          }
        };

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          finishIntro();
        } else {
          gsap.set(container, { pointerEvents: "none" });
          introTween.current = gsap.fromTo(
            container,
            { autoAlpha: 0, y: 14, scale: 0.99 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.3,
              ease: "power2.out",
              onComplete: finishIntro,
            },
          );
        }
      } else {
        clearStyles();
      }

      outroBuilder.current = contextSafe((onComplete, onInterrupt) => {
        introTween.current?.kill();
        introTween.current = null;
        gsap.set(container, { pointerEvents: "none" });

        return gsap.to(container, {
          autoAlpha: 0,
          y: -8,
          scale: 0.995,
          duration: 0.3,
          ease: "power2.in",
          onComplete,
          onInterrupt,
        });
      });

      return () => {
        pendingNavigation.current?.cancel();
        outroBuilder.current = null;
        setHidden.current = null;
        clearMotionStyles.current = null;
        introTween.current = null;
      };
    },
    { scope: containerRef, dependencies: [resolvedPath], revertOnUpdate: true },
  );

  const shouldBlockFn = useCallback<ShouldBlockFn>(({ current, next, action }) => {
    if (action === "BACK" || action === "FORWARD" || action === "GO") {
      pendingNavigation.current?.cancel();
      return false;
    }

    if (current.pathname === next.pathname) return false;
    if (pendingNavigation.current) return true;

    return new Promise<boolean>((resolve, reject) => {
      const container = containerRef.current;
      const animateOutro = outroBuilder.current;
      if (!container || !animateOutro) {
        resolve(false);
        return;
      }

      let settled = false;
      let timeoutId: number | undefined;
      let tween: gsap.core.Tween | undefined;
      let pending: PendingNavigation;

      const finish = (shouldBlock: boolean, completed: boolean) => {
        if (settled) return;
        settled = true;

        if (timeoutId !== undefined) window.clearTimeout(timeoutId);
        if (pendingNavigation.current === pending) pendingNavigation.current = null;

        tween?.kill();
        if (completed) {
          setHidden.current?.();
        } else {
          clearMotionStyles.current?.();
        }

        resolve(shouldBlock);
      };

      const fail = (error: unknown) => {
        if (settled) return;
        settled = true;

        if (timeoutId !== undefined) window.clearTimeout(timeoutId);
        if (pendingNavigation.current === pending) pendingNavigation.current = null;
        tween?.kill();
        clearMotionStyles.current?.();
        reject(error);
      };

      pending = { cancel: () => finish(true, false) };
      pendingNavigation.current = pending;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish(false, true);
        return;
      }

      timeoutId = window.setTimeout(() => finish(false, true), 1000);
      try {
        tween = animateOutro(
          () => finish(false, true),
          () => finish(true, false),
        );
      } catch (error) {
        fail(error);
      }
    });
  }, []);

  useBlocker({
    shouldBlockFn,
    enableBeforeUnload: false,
  });

  return <div ref={containerRef}>{children}</div>;
}

export default function PageTransition({ children }: { children: ReactNode }) {
  const resolvedPath = useRouterState({
    select: (state) => state.resolvedLocation?.pathname ?? state.location.pathname,
  });

  return <RouteTransition resolvedPath={resolvedPath}>{children}</RouteTransition>;
}
