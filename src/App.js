import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './App.css';
import HomePage from "./home";
import AboutPage from "./about";
import MediaPage from "./vid_and_img";
import Calculator from "./calculator";

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Головна сторінка</Link> |{" "}
        <Link to="/about">Про програму</Link> |{" "}
        <Link to="/vid_and_img">Зображення та відео</Link>| {" "}
        <Link to="/calculator">Калькулятор</Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/vid_and_img" element={<MediaPage />} />
        <Route path="/calculator" element={<Calculator />} />
      </Routes>
    </Router>
  );
}

export default App;
