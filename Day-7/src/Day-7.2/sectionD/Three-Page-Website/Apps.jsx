import { Route, Routes } from "react-router-dom";
import "./Apps.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Mainlayout from "./Layout/MainLayout";
import NotFoundPages from "./pages/NotFoundPage";

function Apps() {
  return (
    <>
      <Routes>
        <Route element={<Mainlayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFoundPages/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default Apps