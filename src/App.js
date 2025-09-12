import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CertificatesPage from "./pages/CertificatesPage";
import HistoryPage from "./pages/HistoryPage";
import LoginPage from "./pages/LoginPage";
import BottomNavbar from "./components/BottomNavbar";

// Layout component must be inside Router
function Layout() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/login"; // hide only on login page

  return (
    <div style={{ paddingBottom: hideNavbar ? "0px" : "60px" }}>
      <Routes>
        {/* Default route now redirects based on login */}
        <Route path="/" element={
          localStorage.getItem("token") ? <HomePage /> : <Navigate to="/login" />
        } />
        <Route path="/certificates" element={
          localStorage.getItem("token") ? <CertificatesPage /> : <Navigate to="/login" />
        } />
        <Route path="/history" element={
          localStorage.getItem("token") ? <HistoryPage /> : <Navigate to="/login" />
        } />
        <Route path="/login" element={
          localStorage.getItem("token") ? <Navigate to="/" /> : <LoginPage />
        } />
      </Routes>

      {/* ✅ Only show navbar if not on login */}
      {!hideNavbar && <BottomNavbar />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout /> {/* Now Layout is inside Router ✅ */}
    </Router>
  );
}
