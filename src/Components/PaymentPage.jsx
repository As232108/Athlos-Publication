import React, { useState } from "react";
import { FaCreditCard, FaPaypal, FaGooglePay } from "react-icons/fa";

const PaymentPage = () => {
  const [paymentMethod, setPaymentMethod] = useState("card");

  return (
    
    <div className="min-h-screen bg-gray-50 mt-15 flex items-center justify-center py-10 px-4">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-3xl p-8 md:p-10">
        {/* Header */}
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
          Payment Details
        </h1>

        {/* Payment Method Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={() => setPaymentMethod("card")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition ${
              paymentMethod === "card"
                ? "bg-blue-600 text-white border-blue-600"
                : "border-gray-300 hover:border-blue-600"
            }`}
          >
            <FaCreditCard />
            Card
          </button>

          <button
            onClick={() => setPaymentMethod("paypal")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition ${
              paymentMethod === "paypal"
                ? "bg-blue-600 text-white border-blue-600"
                : "border-gray-300 hover:border-blue-600"
            }`}
          >
            <FaPaypal />
            PayPal
          </button>

          <button
            onClick={() => setPaymentMethod("gpay")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition ${
              paymentMethod === "gpay"
                ? "bg-blue-600 text-white border-blue-600"
                : "border-gray-300 hover:border-blue-600"
            }`}
          >
            <FaGooglePay />
            Google Pay
          </button>
        </div>

        {/* Payment Form */}
        {paymentMethod === "card" && (
          <form className="space-y-4">
            <div>
              <label className="block text-gray-700 text-sm mb-2">Cardholder Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-2">Card Number</label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-gray-700 text-sm mb-2">Expiry Date</label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex-1">
                <label className="block text-gray-700 text-sm mb-2">CVV</label>
                <input
                  type="password"
                  placeholder="123"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Pay Now
            </button>
          </form>
        )}

        {paymentMethod === "paypal" && (
          <div className="text-center text-gray-600">
            <p className="mb-3">You will be redirected to PayPal for secure payment.</p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              Continue with PayPal
            </button>
          </div>
        )}

        {paymentMethod === "gpay" && (
          <div className="text-center text-gray-600">
            <p className="mb-3">Use your registered Google account for payment.</p>
            <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition">
              Pay with Google Pay
            </button>
          </div>
        )}

        {/* Summary */}
        <div className="mt-10 border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Order Summary</h3>
          <div className="flex justify-between text-sm mb-1">
            <span>Subtotal:</span>
            <span>₹1,000</span>
          </div>
          <div className="flex justify-between text-sm mb-1">
            <span>Tax:</span>
            <span>₹100</span>
          </div>
          <div className="flex justify-between font-semibold text-gray-900 text-base mt-2">
            <span>Total:</span>
            <span>₹1,100</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
