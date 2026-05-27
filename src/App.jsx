import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";

import Home from "./pages/Home";
import Analytics from "./pages/Analytics";
import Services from "./pages/Services";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="services" element={<Services />} />
      </Route>
    </Routes>
  );
}