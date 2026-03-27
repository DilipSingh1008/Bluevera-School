import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "../components/Layout";
import AboutUs from "../pages/AboutUs";
import Academics from "../pages/Academics";
import Admissions from "../pages/Admissions";
import Contact from "../pages/Contact";
import Home from "../pages/Home";
import News from "../pages/News";
import PortalPage from "../pages/PortalPage";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/portal" element={<PortalPage />} />
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/Academics" element={<Navigate to="/academics" replace />} />
        <Route path="/Admissions" element={<Navigate to="/admissions" replace />} />
        <Route path="/Portal" element={<Navigate to="/portal" replace />} />
        <Route path="/News" element={<Navigate to="/news" replace />} />
        <Route path="/Contact" element={<Navigate to="/contact" replace />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
