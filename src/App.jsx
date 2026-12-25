import { Navigate, Route, Routes } from "react-router";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ScrollManager from "./components/ScrollManager.jsx";
import Home from "./pages/Home.jsx";
import Company from "./pages/Company.jsx";
import Founder from "./pages/Founder.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import Journal from "./pages/Journal.jsx";
import JournalPost from "./pages/JournalPost.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/company" element={<Company />} />
          <Route path="/founder" element={<Founder />} />
          <Route path="/contact" element={<Navigate to="/founder#contact" replace />} />
          <Route path="/projects" element={<Navigate to="/#divisions" replace />} />
          <Route path="/departments" element={<Navigate to="/#divisions" replace />} />
          <Route path="/research" element={<Navigate to="/projects/tiny-brain" replace />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<JournalPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
