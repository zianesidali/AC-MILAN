import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
// import Squad from "./pages/Squad";
import Home from "./pages/Home";
import Squad from "./pages/Squad";
import Fixtures from "./pages/Fixtures";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Squad" element={<Squad />} />
        <Route path="/Fixtures" element={<Fixtures />} />
        <Route path="/SignIn" element={<SignIn />} />
        <Route path="/SignUp" element={<SignUp />} />
      </Routes>
    </Router>
  );
}

export default App;
