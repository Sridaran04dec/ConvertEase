import { Route, Routes, useParams } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import AnimatedBackground from "./components/AnimatedBackground";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ToolPage from "./pages/ToolPage";
import StaticPage from "./pages/StaticPage";
import NotFound from "./pages/NotFound";
import { getTool } from "./data/tools";

function ToolRoute() {
  const { slug } = useParams();
  const tool = getTool(slug);
  // key remounts the page when you switch tools, so files/options reset
  return tool ? <ToolPage key={slug} tool={tool} /> : <NotFound />;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <AnimatedBackground />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<StaticPage page="about" />} />
          <Route path="/privacy" element={<StaticPage page="privacy" />} />
          <Route path="/terms" element={<StaticPage page="terms" />} />
          <Route path="/contact" element={<StaticPage page="contact" />} />
          <Route path="/:slug" element={<ToolRoute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toaster position="bottom-right" toastOptions={{ className: "font-body text-body-md" }} />
    </div>
  );
}
