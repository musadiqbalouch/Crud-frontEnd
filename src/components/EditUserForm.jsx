import React, { useEffect } from "react";
import { useFormik } from "formik";
import axios from "axios";
import * as Yup from "yup";
import { MdCancel } from "react-icons/md";

const EditUserForm = ({ setModal, editUser, setUsers }) => {
  const Api = `http://localhost:5000/api/users/${editUser._id}`;
  const formik = useFormik({
    initialValues: {
      editfirstName: editUser.firstname,
      editlastName: editUser.lastname,
      editemail: editUser.email,
      editnumber: editUser.number,
    },
    validationSchema: Yup.object({
      editfirstName: Yup.string().min(2, "Too Short!").required("Required"),
      editlastName: Yup.string().min(2, "Too Short!").required("Required"),
      editemail: Yup.string()
        .email("Invalid email address")
        .required("Required"),
      editnumber: Yup.string().required("Required"),
    }),
    onSubmit: async (values) => {
      console.log("Submitting...");
      console.log("API:", Api);

      const user = {
        firstname: values.editfirstName,
        lastname: values.editlastName,
        editemail: values.editemail,
        number: values.editnumber,
      };
      await axios.put(Api, user);
      setModal(false);
      setUsers(user);
    },
  });
  return (
    <div className="bg-linear-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center p-3">
      <form
        onSubmit={formik.handleSubmit}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden relative"
      >
        {/* Top Accent Bar */}
        <div className="h-2 bg-linear-to-br from-blue-500 via-indigo-500 to-purple-500" />

        {/* Cancel Icon */}
        <div className="absolute top-4 right-4 cursor-pointer text-gray-400 hover:text-red-500 transition">
          <MdCancel size={26} onClick={() => setModal(false)} />
        </div>

        <div className="p-8 space-y-5">
          <h2 className="text-2xl font-semibold text-center text-gray-800">
            Simple Form
          </h2>

          {/* First Name */}
          <div>
            <input
              type="text"
              name="editfirstName"
              placeholder="First Name"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.editfirstName}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition"
            />
            {formik.touched.editfirstName && formik.errors.editfirstName && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.editfirstName}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <input
              type="text"
              name="editlastName"
              placeholder="Last Name"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.editlastName}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition"
            />
            {formik.touched.editlastName && formik.errors.editlastName && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.editlastName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              name="editemail"
              placeholder="Email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.editemail}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition"
            />
            {formik.touched.editemail && formik.errors.editemail && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.editemail}
              </p>
            )}
          </div>

          {/* Number */}
          <div>
            <input
              type="text"
              name="editnumber"
              placeholder="Phone Number"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.editnumber}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none transition"
            />
            {formik.touched.editnumber && formik.errors.editnumber && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.editnumber}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full cursor-pointer bg-blue-50 hover:bg-blue-100 active:bg-blue-200 text-blue-700 font-medium py-3.5 rounded-2xl transition-all duration-200 hover:scale-105 shadow-sm"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditUserForm;
