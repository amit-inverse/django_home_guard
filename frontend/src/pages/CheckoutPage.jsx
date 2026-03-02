import { useParams } from "react-router-dom";
import { useForm } from "../context/FormContext";
import { getPricing } from "../config/pricing";
import { useEffect, useState } from "react";
import Step1User from "../components/checkout/Step1User";
import Step2Address from "../components/checkout/Step2Address";
import Step3Review from "../components/checkout/Step3Review";
import Header from "../components/landing/Header";
import NotFound from "./NotFound";

export default function CheckoutPage() {
  const { landing } = useParams();
  const { step, setStep } = useForm();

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
    setStep(1);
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
    <>
      <Header />

      <div className="checkout">
        <div className="steps">
          {pricing.title} - Checkout | Step {step} of 3
        </div>

        {step === 1 && <Step1User />}
        {step === 2 && <Step2Address />}
        {step === 3 && <Step3Review price={pricing.price} landing={landing} />}
      </div>
    </>
  );
}
