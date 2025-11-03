import React from "react";
import { Route, Routes, useLocation } from "react-router";
import Home from "../components/Pages/Home";
import About from "../components/Pages/About";
import Header from "../components/Hearder/Header";
import Login from "../components/Pages/login";
import Signup from "../components/Pages/Signup";

function Navigation() {
  const location = useLocation();
  const hideHeaderPaths = ["/login", "/signup"];
  const shouldHideHeader = hideHeaderPaths.includes(location.pathname);
  return (
    <div className="App">
      {!shouldHideHeader && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </div>
  );
}

export default Navigation;
