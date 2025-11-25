// src/pages/Success.jsx
import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Success = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-green-50 to-white text-center px-4">
            <FaCheckCircle className="text-green-500 w-20 h-20 mb-4 animate-bounce" />
            <h1 className="text-4xl font-bold text-green-700 mb-2">Payment Successful!</h1>
            <p className="text-gray-600 mb-6">
                Thank you for your purchase. Your payment has been processed successfully.
            </p>
            <button
                onClick={() => navigate("/")}
                className="bg-green-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-green-700 transition-all duration-200"
            >
                Go to Home
            </button>
        </div>
    );
};

export default Success;
