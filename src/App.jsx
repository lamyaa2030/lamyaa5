import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "@/layouts/Layout.jsx";
import Movies from "@/pages/Movies.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/movies" replace />} />
        <Route path="/movies" element={<Movies />} />
      </Routes>
    </Layout>
  );
}
