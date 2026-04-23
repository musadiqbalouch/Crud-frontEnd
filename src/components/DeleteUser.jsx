import axios from "axios";
import React from "react";

const DeleteUser = ({ editUser, setModal, setUsers }) => {
  const Api = `http://localhost:5000/api/users/${editUser._id}`;

  const deleteUser = async () => {
    try {
      await axios.delete(Api);
      setModal(false);
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="bg-linear-to-br from-gray-50 to-gray-100 min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden text-center">
        {/* Top Accent Bar */}
        <div className="h-2 bg-linear-to-br from-red-500 via-pink-500 to-orange-500" />

        <div className="p-8 space-y-6">
          {/* Title */}
          <h1 className="text-xl font-semibold text-gray-800 leading-relaxed">
            Are you sure you want to delete <br />
            <span className="text-red-600 font-bold">
              {editUser.firstname} {editUser.lastname}
            </span>
            ?
          </h1>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={() => deleteUser()}
              className="flex-1 bg-red-50 hover:bg-red-100 active:bg-red-200 text-red-700 font-medium py-3 rounded-2xl transition-all duration-200 hover:scale-105 shadow-sm"
            >
              Yes, Delete
            </button>

            <button
              onClick={() => setModal(false)}
              className="flex-1 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 font-medium py-3 rounded-2xl transition-all duration-200 hover:scale-105 shadow-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteUser;
