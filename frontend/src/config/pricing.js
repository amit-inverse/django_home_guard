// export const pricingConfigs = {
//   summer250: {
//     title: "Summer Sale 2025",
//     price: 199.99,
//   },
//   newyear260: {
//     title: "New Year Special 2026",
//     price: 249.99,
//   },
//   spring300: {
//     title: "Spring 2026",
//     price: 299.99,
//   },
// };

// export const getPricing = (landing) => {
//   return pricingConfigs[landing?.toLowerCase()] || {
//     title: "Special Offer",
//     price: 349.99,
//   };
// };

import axios from "axios";

export const getPricing = async (landing) => {
  try {
    const res = await axios.get(
      `http://localhost:8000/api/landing/${landing}/`
    );

    return res.data;
  } catch (err) {
    return null;
  }
};