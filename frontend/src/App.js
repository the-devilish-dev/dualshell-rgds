import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ShellProvider } from "@/state/ShellContext";
import Simulator from "@/components/Simulator";

function App() {
  return (
    <div className="App">
      <ShellProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Simulator />} />
          </Routes>
        </BrowserRouter>
      </ShellProvider>
    </div>
  );
}

export default App;
