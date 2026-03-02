import { useForm } from "../../context/FormContext";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Step3Review({ price, landing }) {
  const navigate = useNavigate();
  const { formData, prev } = useForm();

  const isMonthly = formData.purchaseType === "monthly";

  const yearMap = {
    "1-yr": 1,
    "2-yrs": 2,
    "3-yrs": 3,
  };

  const selectedYears = isMonthly ? 0 : yearMap[formData.purchaseType];

  let subtotal = 0;
  let discount = 0;

  if (isMonthly) {
    subtotal = price / 12;
  } else {
    subtotal = price * selectedYears;
    discount = subtotal * 0.1; // 10% discount
  }

  const total = (subtotal - discount).toFixed(2);

  const handleSubmit = async () => {
    try {
      await axios.post(`http://localhost:8000/api/checkout/${landing}/`, {
        ...formData,
        total,
      });

      toast.success("🎉 Order placed successfully!");

      setTimeout(() => {
        navigate("/thank-you");
      }, 1500);
    } catch (err) {
      toast.error("❌ Something went wrong!");
    }
  };

  return (
    <div className="form">
      <h2>Review Your Order</h2>

      <p>
        <strong>Name:</strong> {formData.name}
      </p>
      <p>
        <strong>Email:</strong> {formData.email}
      </p>
      <p>
        <strong>Phone:</strong> {formData.phone}
      </p>
      <p>
        <strong>Address:</strong> {formData.address}
      </p>
      <p>
        <strong>City:</strong> {formData.city}
      </p>
      <p>
        <strong>ZIP:</strong> {formData.zip}
      </p>

      <br />

      {isMonthly ? (
        <>
          <p>
            <strong>Monthly Price:</strong> ${(price / 12).toFixed(2)}
          </p>
        </>
      ) : (
        <>
          <p>
            <strong>Years:</strong> {selectedYears}
          </p>
          <p>
            <strong>Yearly Price:</strong> ${price.toFixed(2)}
          </p>
          <p>
            <strong>Subtotal:</strong> ${subtotal.toFixed(2)}
          </p>
          <p>
            <strong>Discount (10%):</strong> -${discount.toFixed(2)}
          </p>
        </>
      )}

      <h3>Total: ${total}</h3>

      <div style={{ marginTop: "20px" }}>
        <button onClick={prev}>Back</button>
        <button onClick={handleSubmit} style={{ marginLeft: "10px" }}>
          Place Order
        </button>
      </div>
    </div>
  );
}
