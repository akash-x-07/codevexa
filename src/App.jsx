import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";

import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Services from "./components/services/Content";
import Templates from "./pages/templates/Templates";
import Work from "./pages/work/Work";

import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/work" element={<Work />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;