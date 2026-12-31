import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

export default function useResize(mobileBreakpoint: number) {
  const width = useSyncExternalStore(
    subscribe,
    () => window.innerWidth,
    () => 0
  );

  return { isMobile: width !== 0 && width < mobileBreakpoint, width };
}
