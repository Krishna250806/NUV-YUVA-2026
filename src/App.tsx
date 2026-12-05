import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LOADER_COPY } from "@/data/fest";
import { BallDropLoader } from "@/components/sections/BallDropLoader";
import { LayoutShell } from "@/components/sections/LayoutShell";

const HomePage = lazy(() =>
  import("@/pages/HomePage").then((m) => ({ default: m.HomePage })),
);
const CurrentFestPage = lazy(() =>
  import("@/pages/CurrentFestPage").then((m) => ({ default: m.CurrentFestPage })),
);
const EventsPage = lazy(() =>
  import("@/pages/EventsPage").then((m) => ({ default: m.EventsPage })),
);
const TimelinePage = lazy(() =>
  import("@/pages/TimelinePage").then((m) => ({ default: m.TimelinePage })),
);
const GalleryPage = lazy(() =>
  import("@/pages/GalleryPage").then((m) => ({ default: m.GalleryPage })),
);
const CommitteePage = lazy(() =>
  import("@/pages/CommitteePage").then((m) => ({ default: m.CommitteePage })),
);
const RegisterPage = lazy(() =>
  import("@/pages/RegisterPage").then((m) => ({ default: m.RegisterPage })),
);
const NotFoundPage = lazy(() =>
  import("@/pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })),
);

function shouldPlayInitialLoader(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("loader") === "1") return true;
    return sessionStorage.getItem(LOADER_COPY.sessionKey) !== "1";
  } catch {
    return true;
  }
}

function RouteFallback() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-[100dvh] bg-void flex items-center justify-center"
    >
      <span className="label-track text-accent">TUNING FREQUENCY...</span>
    </div>
  );
}

export function App() {
  const [loaderActive, setLoaderActive] = useState<boolean>(shouldPlayInitialLoader);

  const handleLoaderFinished = useCallback(() => {
    try {
      sessionStorage.setItem(LOADER_COPY.sessionKey, "1");
    } catch {
      // Ignore storage access restrictions
    }
    setLoaderActive(false);
  }, []);

  useEffect(() => {
    const onReplay = () => setLoaderActive(true);
    window.addEventListener("yuva:replay-loader", onReplay);
    return () => window.removeEventListener("yuva:replay-loader", onReplay);
  }, []);

  return (
    <BrowserRouter>
      <BallDropLoader active={loaderActive} onFinished={handleLoaderFinished} />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<LayoutShell />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/fest" element={<CurrentFestPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/committee" element={<CommitteePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
