// App.jsx
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "./App.css";

// Components
import Home from "./components/Home";
import AdminPanel from "./components/AdminPanel";
import LoginAdmin from "./components/LoginAdmin";
import Show from "./components/show.jsx";
import Register from "./components/Register.jsx";
import Login from "./components/Login.jsx";
import Home2 from "./components/Home2.jsx";
import Asos from "./components/Asos.jsx";
import Header from "./components/Header.jsx";
import Contact from "./components/Contact.jsx";

function App() {
  // kirganuser state
  const [kirganuser, setKirganuser] = useState(() => {
    const savedUser = localStorage.getItem("kirganuser");
    return savedUser ? JSON.parse(savedUser) : {};


  });

      const [name, setName] = useState(() => {
    return localStorage.getItem("name") || "";
  });
useEffect(() => {
    if (name) {
      localStorage.setItem("name", name);
    } else {
      localStorage.removeItem("name");
    }
  }, [name]);
  // 🆕 card state moved here (global)
const [card, setCard] = useState(() => {
  const saved = localStorage.getItem("card");
  return saved ? JSON.parse(saved) : [];
});


useEffect(() => {
  localStorage.setItem("card", JSON.stringify(card));
}, [card]);


  useEffect(() => {
    if (kirganuser && Object.keys(kirganuser).length > 0) {
      localStorage.setItem("kirganuser", JSON.stringify(kirganuser));
    } else {
      localStorage.removeItem("kirganuser");
    }
  }, [kirganuser]);

  const headerProps = { setName, name, kirganuser, setKirganuser, card, setCard };

  return (
    <div className="app-container">
      <Router>
        <ConditionalHeader {...headerProps} />
        <Routes>
          <Route
            path="/main"
            element={<Asos card={card} setCard={setCard} />}
          />
          <Route
            path="/home"
            element={<Home card={card} setCard={setCard} />}
          />
          <Route path="/" element={<Home2 />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/register"
            element={<Register setKirganuser={setKirganuser} setName={setName} />}
          />
          <Route
            path="/sign"
            element={<Register setKirganuser={setKirganuser} setName={setName} />}
          />
          <Route
            path="/login"
            element={<Login setKirganuser={setKirganuser} setName={setName} />}
          />
          <Route
            path="/signin"
            element={<Login setKirganuser={setKirganuser} setName={setName} />}
          />
          <Route path="/UmarovAdminPanelLogin" element={<LoginAdmin />} />
          <Route path="/admin1818" element={<AdminPanel />} />
          <Route path="/property/:id" element={<Show />} />
        </Routes>
      </Router>
    </div>
  );
}

function ConditionalHeader(props) {
  const location = useLocation();
  const hiddenPaths = ["/signin", "/sign", "/login", "/register", "/admin","/"];

  if (hiddenPaths.includes(location.pathname)) {
    return null;
  }

  return <Header {...props} />;
}

export default App;
