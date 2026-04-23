import React from "react";

const UserAddAlert = ({ setModal }) => {
  return (
    <div className="w-full max-w-sm bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden text-center">
      {/* Top Accent Bar */}
      <div className="h-2 bg-linear-to-br from-green-500 via-emerald-500 to-teal-500" />

      <div className="p-8 space-y-6">
        {/* Message */}
        <h1 className="text-xl font-semibold text-gray-800">
          User Added Successfully
        </h1>

        {/* Button */}
        <button
          onClick={() => setModal(false)}
          className="w-full cursor-pointer bg-green-50 hover:bg-green-100 active:bg-green-200 text-green-700 font-medium py-3 rounded-2xl transition-all duration-200 hover:scale-105 shadow-sm"
        >
          OK
        </button>
      </div>
    </div>
  );
};

export default UserAddAlert;
