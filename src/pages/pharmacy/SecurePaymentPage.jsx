// src/pages/pharmacy/SecurePaymentPage.jsx
import React from "react";
import BackToHomeButton from "../../components/BackToHomeButton";

const SecurePaymentPage = () => {
  return (
    <div className="min-h-screen pt-28 px-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-teal-800 mb-8">Secure Payment</h1>
      <p className="text-gray-700 mb-4">
        Pay safely using UPI, Debit/Credit Cards, or Net Banking. Your payment
        information is secured with encryption. (Payment gateway integration
        coming soon)
      </p>

      <BackToHomeButton />
    </div>
  );
};

export default SecurePaymentPage;
