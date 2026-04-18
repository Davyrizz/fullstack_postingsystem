import { BrowserRouter, Routes, Route } from "react-router";
import DashboardPage from "./component/DashboardPage";
import LoginPage from "./component/LoginPage";
import SignupPage from "./component/SignupPage";
import HomePage from "./component/HomePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  );
}
