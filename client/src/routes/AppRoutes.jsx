import { Navigate, Route, Routes } from "react-router-dom";
import About from "../pages/About";
import Academics from "../pages/Academics";
import Layout from "../components/Layout";
import Admissions from "../pages/Admissions";
import Contact from "../pages/Contact";
import Faculty from "../pages/Faculty";
import Home from "../pages/Home";
import Programs from "../pages/Programs";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Programs" element={<Navigate to="/programs" replace />} />
        <Route path="/Admissions" element={<Navigate to="/admissions" replace />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
