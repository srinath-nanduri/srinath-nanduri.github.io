import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import About from "./pages/About";
import WhyNot from "./pages/Whynot";
import Online from "./pages/Online";
import Contact from "./pages/Contact";
import Clicks from "./pages/Clicks";
import NotFound from "./pages/NotFound";
import Infosys from "./pages/Infosys";
import MarutiSuzuki from "./pages/MarutiSuzuki";
import Onix from "./pages/Onix";
import Voyaah from "./pages/Voyaah";
import Brillio from "./pages/Brillio";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/WhyNot" element={<WhyNot />} />
        <Route path="/online" element={<Online />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/clicks" element={<Clicks />} />
        <Route path="/infosys" element={<Infosys />} />
        <Route path="/maruti-suzuki" element={<MarutiSuzuki />} />
        <Route path="/onix" element={<Onix />} />
        <Route path="/voyaah" element={<Voyaah />} />
        <Route path="/brillio" element={<Brillio />} />

         {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;