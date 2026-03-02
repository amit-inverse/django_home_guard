import { Routes, Route } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import CheckoutPage from "../pages/CheckoutPage";
import HomePage from "../pages/HomePage";
import ThankYouPage from "../pages/ThankYouPage";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/:landing" element={<LandingPage />} />
      <Route path="/:landing/checkout" element={<CheckoutPage />} />
      <Route path="/thank-you" element={<ThankYouPage />} />
    </Routes>
  );
}
