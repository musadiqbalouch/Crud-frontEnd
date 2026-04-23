import React from "react";
import axios from "axios";
import { FaRegEdit } from "react-icons/fa";
import { useEffect, useState } from "react";
import { MdDelete } from "react-icons/md";
import Modal from "./Modal";
import EditUserForm from "./EditUserForm";
import DeleteUser from "./DeleteUser";
import UserAddAlert from "./UserAddAlert";

const UserData = () => {
  const Api = "http://localhost:5000/api/users";

  const [users, setUsers] = useState([]);
  const [modal, setModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [modalType, setModalType] = useState(null);

  const fetchUser = async () => {
    const res = await axios.get(Api);
    setUsers(res.data);
  };

  const userEdit = (item) => {
    setModal(true);
    setModalType("edit");
    setEditUser(item);
  };

  const deleteUser = (item) => {
    setModal(true);
    setModalType("delete");
    setEditUser(item);
  };
  useEffect(() => {
    fetchUser();
  }, [userEdit, deleteUser]);

  return (
    <div className="bg-linear-to-br from-gray-50 to-gray-100  p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {users?.user?.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200 flex flex-col h-[380px]"
            >
              {/* Top Accent Bar */}
              <div className="h-2 bg-linear-to-br from-blue-500 via-indigo-500 to-purple-500" />

              <div className="flex flex-col flex-1 p-8 text-center">
                {/* Avatar / Initials */}
                <div className="mx-auto w-24 h-24 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-4xl font-semibold shadow-inner mb-6">
                  {item.firstname?.charAt(0)}
                  {item.lastname?.charAt(0)}
                </div>

                {/* User Info */}
                <div className="space-y-3">
                  <h2 className="font-semibold text-2xl text-gray-800 tracking-tight">
                    {item.firstname} {item.lastname}
                  </h2>

                  <p className="text-gray-600 text-[15px] font-medium break-all">
                    {item.email}
                  </p>

                  {/* Optional: Phone */}
                  {item.number && (
                    <p className="text-sm text-gray-500 font-medium">
                      {item.number}
                    </p>
                  )}
                </div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Action Buttons */}
                <div className="flex items-center justify-center gap-4 mt-8">
                  <button
                    onClick={() => userEdit(item)}
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 active:bg-blue-200 text-blue-700 font-medium py-3.5 px-6 rounded-2xl transition-all duration-200 hover:scale-105 shadow-sm"
                  >
                    <FaRegEdit size={20} />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => deleteUser(item)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 active:bg-red-200 text-red-700 font-medium py-3.5 px-6 rounded-2xl transition-all duration-200 hover:scale-105 shadow-sm"
                  >
                    <MdDelete size={20} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modals */}
      {modal && modalType === "edit" && (
        <Modal>
          <EditUserForm
            setModal={setModal}
            editUser={editUser}
            setUsers={setUsers}
          />
        </Modal>
      )}

      {modal && modalType === "delete" && (
        <Modal>
          <DeleteUser setModal={setModal} editUser={editUser} />
        </Modal>
      )}
    </div>
  );
};

export default UserData;
