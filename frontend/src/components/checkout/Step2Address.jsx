import { useState } from "react";
import { useForm } from "../../context/FormContext";

export default function Step2Address() {
  const { formData, update, next, prev } = useForm();
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    // City validation
    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.city)) {
      newErrors.city = "City should contain only letters";
    }

    // Zip validation (5 or 6 digits)
    if (!formData.zip.trim()) {
      newErrors.zip = "Zip code is required";
    } else if (!/^[0-9]{5,6}$/.test(formData.zip)) {
      newErrors.zip = "Zip must be 5 or 6 digits";
    }

    // Purchase type validation
    if (!formData.purchaseType) {
      newErrors.purchaseType = "Please select a plan";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      next();
    }
  };

  return (
    <div className="form">
      <div>
        <input
          placeholder="Address"
          value={formData.address}
          onChange={(e) => update("address", e.target.value)}
        />
        {errors.address && <p style={{ color: "red" }}>{errors.address}</p>}
      </div>

      <div>
        <input
          placeholder="City"
          value={formData.city}
          onChange={(e) => update("city", e.target.value)}
        />
        {errors.city && <p style={{ color: "red" }}>{errors.city}</p>}
      </div>

      <div>
        <input
          placeholder="Zip"
          value={formData.zip}
          onChange={(e) => update("zip", e.target.value)}
        />
        {errors.zip && <p style={{ color: "red" }}>{errors.zip}</p>}
      </div>

      <div>
        <select
          value={formData.purchaseType}
          onChange={(e) => update("purchaseType", e.target.value)}
        >
          <option value="monthly">Monthly</option>
          <option value="1-yr">1 year</option>
          <option value="2-yrs">2 years</option>
          <option value="3-yrs">3 years</option>
        </select>
        {errors.purchaseType && (
          <p style={{ color: "red" }}>{errors.purchaseType}</p>
        )}
      </div>

      <div style={{ marginTop: "15px" }}>
        <button onClick={prev}>Back</button>
        <button onClick={handleNext} style={{ marginLeft: "10px" }}>
          Next
        </button>
      </div>
    </div>
  );
}