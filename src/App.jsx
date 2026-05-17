import { Routes, Route, useLocation } from "react-router-dom";
import LoadingOverlay from "./components/LoadingOverlay";
import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Home from "./pages/Home";
import Biography from "./pages/Biography";

function App() {
  const location = useLocation();
  const [routeLoading, setRouteLoading] = React.useState(false);
  const shouldUseGlobalOverlay = true;

  React.useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/biography" element={<Biography />} />
      </Routes>
    </>
  );
}

export default App;