import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import LandingPage from "./pages/LandingPage";
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>

      {/* Chatbot flotante siempre activo */}
      <Chatbot />

      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;