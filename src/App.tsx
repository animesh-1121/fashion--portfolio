import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { SmoothScroll } from "./motion/SmoothScroll";
import { Preloader } from "./motion/Preloader";
import { Cursor } from "./motion/Cursor";
import { TransitionProvider } from "./motion/Transition";
import { SoundProvider } from "./motion/Sound";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Collections } from "./pages/Collections";
import { Collection } from "./pages/Collection";
import { Process } from "./pages/Process";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";
import { Work } from "./pages/Work";
import { Illustration } from "./pages/Illustration";
import { Draping } from "./pages/Draping";
import { Digital } from "./pages/Digital";
import { Industry } from "./pages/Industry";

function Page() {
  const location = useLocation();
  // Keyed by path so every page mounts fresh and its animations start clean.
  return (
    <main key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/collections/:slug" element={<Collection />} />
        <Route path="/work" element={<Work />} />
        <Route path="/illustration" element={<Illustration />} />
        <Route path="/draping" element={<Draping />} />
        <Route path="/digital" element={<Digital />} />
        <Route path="/industry" element={<Industry />} />
        <Route path="/process" element={<Process />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SoundProvider>
      <SmoothScroll />
      <Preloader />
      <TransitionProvider>
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] bg-ink text-bone px-4 py-2">
          Skip to content
        </a>
        <Nav />
        <div id="content">
          <Page />
          <Footer />
        </div>
        <Cursor />
      </TransitionProvider>
      <div className="grain" aria-hidden />
      </SoundProvider>
    </BrowserRouter>
  );
}
