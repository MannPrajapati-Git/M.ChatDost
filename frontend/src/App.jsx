import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Footer from "./components/Footer";

// Small wrapper to get activePage from URL and render Navbar + routes
function AppShell() {
    const location = useLocation();
    // Derive active link from current path
    const activePage =
        location.pathname === "/about" ? "about" : "home";

    return (
        <>
            <Navbar activePage={activePage} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/about" element={<About />} />
                {/* Optional: catch-all route /}
{/ <Route path="*" element={<Home />} /> */}
            </Routes>
            <Footer />
        </>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AppShell />
        </BrowserRouter>
    );
}