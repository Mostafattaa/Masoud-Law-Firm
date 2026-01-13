import { Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Qr from "./pages/qr";

function App() {
  return (
    <HelmetProvider>
      <div className="min-h-screen">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Home />} />
          <Route path="/services" element={<Home />} />
          <Route path="/team" element={<Home />} />
          <Route path="/contact" element={<Home />} />
          <Route path="/qr" element={<Qr />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
        
      </div>
    </HelmetProvider>
  );
}

export default App;
