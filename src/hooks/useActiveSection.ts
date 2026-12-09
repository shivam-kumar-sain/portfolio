import { useEffect, useState } from "react";

export function useActiveSection(ids: readonly string[], fallback: string): string {
  const [active, setActive] = useState(fallback);
  const idsKey = ids.join("|");

  useEffect(() => {
    const sectionIds = idsKey.split("|").filter(Boolean);
    let frame = 0;

    const compute = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = fallback;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= marker) {
          current = id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      if (atBottom) {
        current = sectionIds[sectionIds.length - 1] ?? current;
      }

      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [fallback, idsKey]);

  return active;
}
