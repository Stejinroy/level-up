import { useEffect, useState } from "react";

/** Short ignition animation shown once per browser session. */
export function Intro() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("levelup-intro") === "done") return;
      sessionStorage.setItem("levelup-intro", "done");
    } catch {
      /* storage unavailable */
    }
    setShow(true);
    const t = setTimeout(() => setShow(false), 2000);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div className="intro-veil fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
      <p className="ignite font-display text-xs uppercase tracking-[0.6em] text-primary/80">
        Igniting the forge
      </p>
      <h2 className="ignite mt-3 font-display text-4xl font-black uppercase tracking-[0.2em] text-foreground sm:text-6xl">
        Level <span className="text-primary text-glow">Up</span>
      </h2>
      <div className="mt-6 h-[3px] w-64 overflow-hidden rounded-full bg-secondary">
        <div className="xp-bar sweep-line h-full w-1/2 rounded-full" />
      </div>
    </div>
  );
}
