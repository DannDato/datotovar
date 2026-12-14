import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import "aos/dist/aos.css";

import Home from "./pages/Home";
import Biography from "./pages/Biography";
import Projects from "./pages/Projects";
import Links from "./pages/Links";
import Contact from "./pages/Contact";
import Dossier from "./pages/Dossier";
import Seo from "./seo/Seo";
import CleanLayout from "./layout/CleanLayout";
import Button from "./elements/Button";

function App() {
  const location = useLocation();

  const aosRef = useRef(null);
  useEffect(() => {
    let active = true;
    let rafId;
    import("aos").then(({ default: AOS }) => {
      if (!active) return;
      if (!aosRef.current) {
        AOS.init({ duration: 800, once: true, easing: "ease-out-cubic", offset: 36 });
        aosRef.current = AOS;
        document.documentElement.classList.add("aos-ready");
      }
      rafId = requestAnimationFrame(() => AOS.refreshHard());
    }).catch(error => console.warn("No se pudieron iniciar las animaciones", error));
    return () => { active = false; if (rafId) cancelAnimationFrame(rafId); };
  }, [location.pathname]);

  return (
    <>
      <Seo />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/biography" element={<Biography />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/links" element={<Links />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dossier" element={<Dossier />} />
        <Route path="*" element={<CleanLayout><section className="relative z-10 py-12"><h1 className="text-4xl mb-4">Página no encontrada</h1><p className="mb-6">Regresa al sitio oficial de Dato Tovar.</p><Button href="/">Ir al inicio</Button></section></CleanLayout>} />
      </Routes>
    </>
  );
}

export default App;