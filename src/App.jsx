import { Routes, Route } from "react-router-dom";
import Topbar from "./components/Topbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToHash from "./components/ScrollToHash.jsx";
import LandingPage from "./pages/Landing.jsx";
import BuilderPage from "./pages/BuilderPage.jsx";

function App() {
  return (
    <div className="page-shell">
      <Topbar />
      <ScrollToHash />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/builder" element={<BuilderPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

