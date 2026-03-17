import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Owners from "./pages/Owners";
import Tenants from "./pages/Tenants";
import Properties from "./pages/Properties";
import Bookings from "./pages/Bookings";
import Payments from "./pages/Payments";
import Complaints from "./pages/Complaints";

import "./App.css";

function App() {
    return (
        <Router>
            <div className="app">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/owners" element={<Owners />} />
                    <Route path="/tenants" element={<Tenants />} />
                    <Route path="/properties" element={<Properties />} />
                    <Route path="/bookings" element={<Bookings />} />
                    <Route path="/payments" element={<Payments />} />
                    <Route path="/complaints" element={<Complaints />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;