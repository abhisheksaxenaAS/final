// src/pages/Cancel.jsx
import React from "react";
import { FaTimesCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Cancel = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-red-50 to-white text-center px-4">
            <FaTimesCircle className="text-red-500 w-20 h-20 mb-4 animate-pulse" />
            <h1 className="text-4xl font-bold text-red-700 mb-2">Payment Canceled</h1>
            <p className="text-gray-600 mb-6">
                Your payment was not completed. You can retry the payment or go back to home.
            </p>
            <div className="flex gap-4">
                <button
                    onClick={() => navigate("/")}
                    className="bg-gray-700 text-white px-6 py-3 rounded-xl shadow-md hover:bg-gray-800 transition-all duration-200"
                >
                    Go to Home
                </button>
                <button
                    onClick={() => navigate("/checkout")}
                    className="bg-red-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-red-700 transition-all duration-200"
                >
                    Try Again
                </button>
            </div>
        </div>
    );
};

export default Cancel;
