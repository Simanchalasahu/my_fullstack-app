import Dashboard from "./Pages/Dashboard";
import CreateNotes from "./Pages/CreateNotes";
import Profile from "./Pages/Profile";
import Login from "./Pages/Login";
import About from "./Pages/About";
import Signup from "./Pages/Signup";
import ForgotPassword from "./Pages/ForgotPassword";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
import Home from "./Pages/Home";
import ProtectedRoute from "./Pages/ProtectedRoutes";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast"
export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Toaster />
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/create-notes" element={<ProtectedRoute><CreateNotes /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}