import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/landing/Header";
import Footer from "../components/landing/Footer";
import { getPricing } from "../config/pricing";
import NotFound from "./NotFound";

export default function LandingPage() {
  const navigate = useNavigate();
  const { landing } = useParams();

  const [pricing, setPricing] = useState(undefined); // undefined = loading
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const loadPricing = async () => {
      const data = await getPricing(landing);

      if (!data) {
        setNotFound(true);
      } else {
        setPricing(data);
      }
    };

    loadPricing();
  }, [landing]);

  if (pricing === undefined && !notFound) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "20px",
          fontWeight: "500",
        }}
      >
        Loading...
      </div>
    );
  }

  if (notFound) {
    return <NotFound />;
  }

  return (
    <div className="landing-wrapper">
      <Header />

      <main className="landing">
        <div className="card">
          <h1>{pricing.title}</h1>
          <h2>${pricing.price} / Year</h2>

          <button onClick={() => navigate(`/${landing}/checkout`)}>
            Proceed to Checkout
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
}
